// Run by hand with pnpm run videos:test. Not part of pnpm test or any build check (owner, December 19, 2026).
// The walkthrough videos: the caption file format, that each tool video has its recording script and files, and that
// every video on the site, the tools' and the quality control system's, states its true length and has its captions as text.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { PROGRAM_CASE_VIDEOS, QC_FIRST, QC_WALKTHROUGHS, TOOL_VIDEOS } from '../../../src/content/tool-videos.ts';
import { buildVtt, vttTime } from '../recording.mjs';
import { VIDEOS, captionText } from '../record-tool-videos.mjs';

const videoDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../public/videos');

test('vttTime writes hours, minutes, seconds and milliseconds', () => {
  assert.equal(vttTime(0), '00:00:00.000');
  assert.equal(vttTime(65.25), '00:01:05.250');
  assert.equal(vttTime(3725.5), '01:02:05.500');
  assert.equal(vttTime(-1), '00:00:00.000');
});

test('buildVtt shows each caption until the next one starts', () => {
  const vtt = buildVtt([{ at: 0.5, text: 'First' }, { at: 3, text: 'Second' }], 7);
  assert.equal(vtt, 'WEBVTT\n\n1\n00:00:00.500 --> 00:00:03.000\nFirst\n\n2\n00:00:03.000 --> 00:00:07.000\nSecond\n');
});

test('buildVtt leaves a gap while the caption is hidden', () => {
  const vtt = buildVtt([{ at: 1, text: 'First' }, { at: 4, text: '' }, { at: 6, text: 'Second' }], 9);
  assert.equal(vtt, 'WEBVTT\n\n1\n00:00:01.000 --> 00:00:04.000\nFirst\n\n2\n00:00:06.000 --> 00:00:09.000\nSecond\n');
});

test('buildVtt joins a caption that comes straight back and drops one shown for under a fifth of a second', () => {
  const vtt = buildVtt([
    { at: 0, text: 'Same' }, { at: 2, text: '' }, { at: 2.05, text: 'Same' },
    { at: 5, text: 'Flash' }, { at: 5.01, text: 'Next' },
  ], 8);
  assert.equal(vtt, 'WEBVTT\n\n1\n00:00:00.000 --> 00:00:05.000\nSame\n\n2\n00:00:05.010 --> 00:00:08.000\nNext\n');
});

test('every tool video on the site has a recording script and its files', () => {
  assert.deepEqual(VIDEOS.map((video) => video.name).sort(), Object.keys(TOOL_VIDEOS).sort());
  for (const [name, video] of Object.entries(TOOL_VIDEOS)) {
    assert.equal(video.file.replace(/-\d{4}-\d{2}-\d{2}$/u, ''), name);
    for (const file of [`${name}.mp4`, `${name}-poster.jpg`, `${name}.vtt`, `${name}.txt`]) {
      assert.ok(existsSync(path.join(videoDir, file)), `${file} is missing from public/videos`);
    }
    assert.ok(video.seconds > 0 && video.seconds < 180, `${name} runs ${video.seconds} seconds`);
    assert.doesNotMatch(video.shows, /Maryland/u);
  }
});

/** An MP4's length in seconds, from the duration and time scale in its movie header box. */
function mp4Seconds(file) {
  const bytes = readFileSync(file);
  const at = bytes.indexOf('mvhd');
  assert.ok(at > 0, `${file} has no movie header`);
  const version = bytes[at + 4];
  const timescale = version === 1 ? bytes.readUInt32BE(at + 24) : bytes.readUInt32BE(at + 16);
  const duration = version === 1 ? Number(bytes.readBigUInt64BE(at + 28)) : bytes.readUInt32BE(at + 20);
  return duration / timescale;
}

test('every video on the site states its length to the nearest second', () => {
  const videos = [
    ...Object.values(TOOL_VIDEOS).map((video) => [video.file, video.seconds]),
    ...[QC_FIRST, ...QC_WALKTHROUGHS].map((video) => [`qc-platform/${video.id}`, video.seconds]),
    ...PROGRAM_CASE_VIDEOS.map((video) => [`program-cases/${video.id}`, video.seconds]),
  ];
  for (const [file, seconds] of videos) {
    assert.equal(Math.round(mp4Seconds(path.join(videoDir, `${file}.mp4`))), seconds, `${file} length`);
  }
});

test('every video has its poster, captions and the captions as text, and the text matches the captions', () => {
  for (const video of Object.values(TOOL_VIDEOS)) {
    const vtt = readFileSync(path.join(videoDir, `${video.file}.vtt`), 'utf8');
    assert.equal(readFileSync(path.join(videoDir, `${video.file}.txt`), 'utf8'), captionText(video.title, vtt), `${video.file}.txt`);
  }
  for (const video of [QC_FIRST, ...QC_WALKTHROUGHS]) {
    for (const ext of ['mp4', 'jpg', 'vtt', 'txt']) {
      assert.ok(existsSync(path.join(videoDir, 'qc-platform', `${video.id}.${ext}`)), `qc-platform/${video.id}.${ext} is missing`);
    }
    const firstLine = readFileSync(path.join(videoDir, 'qc-platform', `${video.id}.txt`), 'utf8').split('\n')[0];
    assert.equal(video.title, firstLine, `${video.id}: the page names the video as its captions do`);
  }
  for (const video of PROGRAM_CASE_VIDEOS) {
    for (const ext of ['mp4', 'jpg', 'vtt', 'txt']) {
      assert.ok(existsSync(path.join(videoDir, 'program-cases', `${video.id}.${ext}`)), `program-cases/${video.id}.${ext} is missing`);
    }
  }
});

test('the quality control video folder holds only the listed videos, named as its videos.json names them', () => {
  const folder = path.join(videoDir, 'qc-platform');
  const listed = [QC_FIRST, ...QC_WALKTHROUGHS];
  const manifest = JSON.parse(readFileSync(path.join(folder, 'videos.json'), 'utf8'));
  assert.deepEqual(listed.map(({ id, title }) => ({ id, title })), manifest.map(({ id, title }) => ({ id, title })));
  const files = listed.flatMap(({ id }) => ['mp4', 'jpg', 'vtt', 'txt'].map((ext) => `${id}.${ext}`));
  assert.deepEqual(readdirSync(folder).sort(), [...files, 'videos.json'].sort());
});

test('captionText keeps each caption, drops cue numbers and times, and puts the title first', () => {
  const vtt = 'WEBVTT\n\n1\n00:00:00.000 --> 00:00:02.000\nFirst\n\n2\n00:00:02.000 --> 00:00:04.000\nSecond line\nand its detail\n';
  assert.equal(captionText('Title', vtt), 'Title\n\nFirst\n\nSecond line\nand its detail\n');
});
