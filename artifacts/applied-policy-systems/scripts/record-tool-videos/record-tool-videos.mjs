// Records one walkthrough video per tool from the built site and writes public/videos/<tool>.mp4,
// <tool>-poster.jpg, <tool>.vtt and <tool>.txt, the captions as text.
//
//   pnpm run build && pnpm run serve      (in another terminal)
//   pnpm run videos:record                (every tool)
//   pnpm run videos:record -- benefits-by-immigration-status
//
// SITE_URL changes where the site is read from (default http://127.0.0.1:4173). NAVIGATOR_URL is a copy of the
// Tax and Benefits Policy Navigator for its video, which the Tools page links on its own host, such as
// `uv run policy-system serve --seed-sql-dev` from Nash0984/tax-benefits-policy-system.
// A video marked `film: true` is made the film way: 1920 by 1080 screencast footage and a step log (recorder.mjs), a camera,
// captions, pointer and cards added in Remotion (film/), and a check that no still outlasts 2 seconds. Add --reuse to plan
// and render again from the last recording of that video, and --stills to render a few frames of each beat instead.
// Video needs Playwright's ffmpeg: `pnpm exec playwright install chromium ffmpeg`.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { assertNoStills, assertPlainVideo } from './check-film.mjs';
import { planFilm } from './plan-film.mjs';
import { renderFilm, renderStills } from './render-film.mjs';
import { startFilm } from './recorder.mjs';
import { saveVideo, startRecording } from './recording.mjs';
import { TOOL_VIDEOS } from '../../src/content/tool-videos.ts';
import { sourceHashes } from './freshness.mjs';
import { video as screening } from './tax-credits-and-benefits-screening.mjs';
import { video as immigration } from './benefits-by-immigration-status.mjs';
import { video as formChecker } from './medical-exemption-form-checker.mjs';
import { video as glossary } from './plain-language-public-benefits-glossary.mjs';
import { video as navigator } from './tax-and-benefits-policy-navigator.mjs';
import { video as roundtable } from './free-tax-prep-roundtable.mjs';

/** Longest a video should run before the recording warns, and the length it may never pass. */
export const TARGET_SECONDS = 150;
export const MAX_SECONDS = 180;

export const VIDEOS = [screening, immigration, formChecker, glossary, navigator, roundtable];

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, '../../public/videos');
const siteUrl = (process.env.SITE_URL || 'http://127.0.0.1:4173').replace(/\/$/u, '');

/**
 * A caption file's captions as plain text under the video's title, one caption to a paragraph, laid out like the
 * quality control system's caption text files. The site links to it so the captions can be read without the video.
 */
export function captionText(title, vtt) {
  const cues = vtt.replace(/\r/gu, '').split(/\n{2,}/u).slice(1)
    .map((block) => block.split('\n').filter((line) => line && !/^\d+$/u.test(line) && !line.includes('-->')).join('\n'))
    .filter(Boolean);
  return `${title}\n\n${cues.join('\n\n')}\n`;
}

/** Writes <tool>.txt from <tool>.vtt. */
export function writeCaptionText(name) {
  const vtt = readFileSync(path.join(outDir, `${name}.vtt`), 'utf8');
  writeFileSync(path.join(outDir, `${name}.txt`), captionText(TOOL_VIDEOS[name].title, vtt));
}

/** Notes the commit, day and hash of every file a video shows, for scripts/check-video-freshness.mjs. */
function noteRecording(name) {
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
  const file = path.join(here, 'recordings.json');
  const record = JSON.parse(readFileSync(file, 'utf8'));
  const sources = JSON.parse(readFileSync(path.join(here, 'video-sources.json'), 'utf8'));
  const root = git('rev-parse', '--show-toplevel');
  const files = sourceHashes({ root, tracked: git('-C', root, 'ls-files').split('\n').filter(Boolean), sources, video: name });
  record.videos[name] = { recordedFrom: git('rev-parse', 'HEAD'), recordedOn: new Date().toISOString().slice(0, 10), files };
  writeFileSync(file, `${JSON.stringify(record, null, 2)}\n`);
}

/** The first, a settled and the last frame of each beat: the title card, each camera move and the end card. */
function beatFrames(props) {
  const frames = new Set([0, props.titleCard ? props.titleCard.frames - props.dissolveFrames - 2 : 0, props.footage.from + props.dissolveFrames + 6]);
  for (const move of props.camera.filter((entry) => entry.ease !== 'linear')) frames.add(props.footage.from + move.from + move.frames + 4);
  if (props.endCard) { frames.add(props.endCard.from + props.dissolveFrames + 4); frames.add(props.durationInFrames - 2); }
  return [...frames].filter((frame) => frame >= 0 && frame < props.durationInFrames).sort((a, b) => a - b);
}

/** A film-style video: screencast footage and a step log, then the camera, captions, pointer and cards added in Remotion. */
async function recordFilm(video, { reuse, stills }) {
  const work = path.join(os.tmpdir(), `tool-film-${video.name}`);
  const footage = path.join(work, 'footage.mp4');
  const logFile = path.join(work, 'recording.json');
  let recording;
  if (reuse) {
    if (!existsSync(logFile) || !existsSync(footage)) throw new Error(`No earlier recording of ${video.name} in ${work}; record it once without --reuse.`);
    recording = JSON.parse(readFileSync(logFile, 'utf8'));
  } else {
    const recorder = await startFilm(chromium, work);
    const goto = recorder.page.goto.bind(recorder.page);
    recorder.page.goto = (url, options) => goto(url.startsWith('/') ? `${siteUrl}${url}` : url, options);
    await video.run(recorder);
    recording = await recorder.finish(footage);
    writeFileSync(logFile, JSON.stringify(recording, null, 1));
  }
  const plan = planFilm(recording);
  writeFileSync(path.join(work, 'film-plan.json'), JSON.stringify({ timeline: plan.timeline, props: plan.props, problems: plan.problems }, null, 1));
  if (plan.problems.length) throw new Error(`${video.name} breaks the narration rules:\n  ${plan.problems.join('\n  ')}`);
  // A video over the limit is cut or split before it replaces the committed files.
  if (plan.timeline.total > MAX_SECONDS) throw new Error(`${video.name} runs ${plan.timeline.total.toFixed(0)} seconds, over the ${MAX_SECONDS} second limit.`);
  if (plan.timeline.total > TARGET_SECONDS) throw new Error(`${video.name} runs ${plan.timeline.total.toFixed(0)} seconds, over the ${TARGET_SECONDS} second target.`);
  const props = { ...plan.props, footageSrc: 'footage.mp4' };
  if (stills) {
    const written = await renderStills({ props, footagePath: footage, frames: beatFrames(props), outDir: path.join(work, 'stills'), workDir: work });
    console.log(`${video.name}: ${written.length} frames in ${path.join(work, 'stills')}`);
    return;
  }
  const rendered = path.join(work, 'film.mp4');
  await renderFilm({ props, footagePath: footage, outPath: rendered, workDir: work });
  assertNoStills(rendered, plan.cards);
  assertPlainVideo(rendered);
  mkdirSync(outDir, { recursive: true });
  const mp4 = path.join(outDir, `${video.name}.mp4`);
  const run = (args) => {
    const result = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
    if (result.status !== 0) throw new Error(`ffmpeg failed: ffmpeg ${args.join(' ')}`);
  };
  run(['-i', rendered, '-c', 'copy', '-movflags', '+faststart', mp4]);
  run(['-ss', plan.posterAt.toFixed(3), '-i', mp4, '-frames:v', '1', '-q:v', '3', path.join(outDir, `${video.name}-poster.jpg`)]);
  writeFileSync(path.join(outDir, `${video.name}.vtt`), plan.vtt);
  writeCaptionText(video.name);
  console.log(`${video.name}: ${plan.timeline.total.toFixed(0)} seconds, ${path.relative(process.cwd(), mp4)}`);
  noteRecording(video.name);
}

async function record(video) {
  const recorder = await startRecording(chromium, path.join(os.tmpdir(), `tool-video-${video.name}`));
  const goto = recorder.page.goto.bind(recorder.page);
  recorder.page.goto = (url, options) => goto(url.startsWith('/') ? `${siteUrl}${url}` : url, options);
  await video.run(recorder);
  const saved = saveVideo(await recorder.finish(), outDir, video.name);
  writeCaptionText(video.name);
  console.log(`${video.name}: ${saved.seconds.toFixed(0)} seconds, ${path.relative(process.cwd(), saved.mp4)}`);
  noteRecording(video.name);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const flags = process.argv.slice(2).filter((arg) => arg.startsWith('--') && arg !== '--');
  const wanted = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
  const unknown = wanted.filter((name) => !VIDEOS.some((video) => video.name === name));
  if (unknown.length) throw new Error(`No video named ${unknown.join(', ')}`);
  for (const video of VIDEOS.filter((v) => !wanted.length || wanted.includes(v.name))) {
    if (video.film) await recordFilm(video, { reuse: flags.includes('--reuse'), stills: flags.includes('--stills') });
    else await record(video);
  }
}
