import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

// One mark everywhere: public/favicon.svg is the only drawing of the cube. The header shows that file,
// the link-preview image (src/assets/og-image.svg, rendered to public/og-image.png) repeats its shapes, and
// the raster icons below are rendered from it at fixed sizes on a white square:
//   favicon.ico 32x32 (browsers that do not read SVG), apple-touch-icon.png 180x180 (iPhone and iPad home
//   screen), icon-192.png and icon-512.png (Android, named in manifest.webmanifest).
// When the mark changes, render all four again from favicon.svg and change og-image.svg to match.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (name) => path.join(root, 'public', name);
const read = (file) => fs.readFileSync(file, 'utf8');

function pngSize(file) {
  const bytes = fs.readFileSync(file);
  assert.equal(bytes.subarray(1, 4).toString('ascii'), 'PNG', `${file} is a PNG`);
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

function markShapes(svg) {
  return svg.match(/<(path|circle)\b[^>]*\/>/g) ?? [];
}

test('the page head names every icon once, and each file exists', () => {
  const html = read(path.join(root, 'index.html'));
  const links = [
    ['<link rel="icon" href="/favicon.ico" sizes="32x32" />', 'favicon.ico'],
    ['<link rel="icon" type="image/svg+xml" href="/favicon.svg" />', 'favicon.svg'],
    ['<link rel="apple-touch-icon" href="/apple-touch-icon.png" />', 'apple-touch-icon.png'],
    ['<link rel="manifest" href="/manifest.webmanifest" />', 'manifest.webmanifest'],
  ];
  for (const [tag, file] of links) {
    assert.equal(html.split(tag).length - 1, 1, `index.html has ${tag} once`);
    assert.ok(fs.existsSync(pub(file)), `public/${file} exists`);
  }
});

test('the raster icons have the sizes browsers and phones ask for', () => {
  assert.deepEqual(pngSize(pub('apple-touch-icon.png')), [180, 180]);
  const ico = fs.readFileSync(pub('favicon.ico'));
  assert.deepEqual([ico.readUInt16LE(0), ico.readUInt16LE(2)], [0, 1], 'favicon.ico is an icon file');
  assert.deepEqual([ico[6], ico[7]], [32, 32], 'favicon.ico is 32x32');
});

test('the manifest names icons that exist at the sizes it states', () => {
  const manifest = JSON.parse(read(pub('manifest.webmanifest')));
  assert.equal(manifest.name, 'Applied Policy Systems');
  assert.equal(manifest.id, '/');
  assert.equal(manifest.start_url, '/');
  assert.equal(manifest.scope, '/');
  assert.equal(manifest.display, 'browser');
  assert.equal(manifest.lang, 'en-US');
  assert.equal(manifest.theme_color, '#112f4e');
  assert.equal(manifest.background_color, '#ffffff');
  assert.ok(typeof manifest.description === 'string' && manifest.description.trim().length > 20);
  assert.ok(manifest.icons.length >= 2);
  for (const icon of manifest.icons) {
    const file = pub(icon.src.replace(/^\//, ''));
    const [width, height] = pngSize(file);
    assert.equal(icon.sizes, `${width}x${height}`, `${icon.src} is ${icon.sizes}`);
    assert.equal(icon.type, 'image/png');
    assert.equal(icon.purpose, 'any');
  }
});

test('the header and the link-preview image use the same mark as the tab icon', () => {
  const brandMark = read(path.join(root, 'src', 'components', 'BrandMark.tsx'));
  assert.match(brandMark, /favicon\.svg/, 'the header mark is public/favicon.svg');
  const mark = markShapes(read(pub('favicon.svg')));
  assert.equal(mark.length, 5, 'the mark has three faces, one edge line and the center node');
  const preview = markShapes(read(path.join(root, 'src', 'assets', 'og-image.svg')));
  for (const shape of mark) assert.ok(preview.includes(shape), `og-image.svg repeats ${shape}`);
});
