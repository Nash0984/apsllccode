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
// Video needs Playwright's ffmpeg: `pnpm exec playwright install chromium ffmpeg`.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { saveVideo, startRecording } from './recording.mjs';
import { TOOL_VIDEOS } from '../../src/content/tool-videos.ts';
import { sourceHashes } from './freshness.mjs';
import { video as screening } from './tax-credits-and-benefits-screening.mjs';
import { video as immigration } from './benefits-by-immigration-status.mjs';
import { video as formChecker } from './medical-exemption-form-checker.mjs';
import { video as glossary } from './plain-language-public-benefits-glossary.mjs';
import { video as navigator } from './tax-and-benefits-policy-navigator.mjs';

export const VIDEOS = [screening, immigration, formChecker, glossary, navigator];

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
  const wanted = process.argv.slice(2).filter((arg) => arg !== '--');
  const unknown = wanted.filter((name) => !VIDEOS.some((video) => video.name === name));
  if (unknown.length) throw new Error(`No video named ${unknown.join(', ')}`);
  for (const video of VIDEOS.filter((v) => !wanted.length || wanted.includes(v.name))) await record(video);
}
