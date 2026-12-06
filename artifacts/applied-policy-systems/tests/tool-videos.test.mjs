// The tool walkthrough videos: the caption file format, and that each video shown on a tool page has its
// recording script, MP4, poster and caption file.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { TOOL_VIDEOS } from '../src/content/tool-videos.ts';
import { buildVtt, vttTime } from '../scripts/record-tool-videos/recording.mjs';
import { VIDEOS } from '../scripts/record-tool-videos/record-tool-videos.mjs';

const videoDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/videos');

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
    assert.equal(video.file, name);
    for (const file of [`${name}.mp4`, `${name}-poster.jpg`, `${name}.vtt`]) {
      assert.ok(existsSync(path.join(videoDir, file)), `${file} is missing from public/videos`);
    }
    assert.ok(video.seconds > 0 && video.seconds < 180, `${name} runs ${video.seconds} seconds`);
    assert.doesNotMatch(video.shows, /Maryland/u);
  }
});
