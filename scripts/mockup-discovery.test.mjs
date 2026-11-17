import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { discoverMockupFiles } from '../artifacts/mockup-sandbox/mockupDiscovery.ts';

test('mockup discovery finds nested TSX files and excludes underscore paths', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'mockup-discovery-'));
  t.after(() => rm(root, { recursive: true, force: true }));

  const mockups = path.join(root, 'src/components/mockups');
  await mkdir(path.join(mockups, 'nested'), { recursive: true });
  await mkdir(path.join(mockups, '_private'), { recursive: true });
  await mkdir(path.join(mockups, 'nested/_internal'), { recursive: true });
  await writeFile(path.join(mockups, 'Home.tsx'), '');
  await writeFile(path.join(mockups, '_helper.tsx'), '');
  await writeFile(path.join(mockups, 'nested/Details.tsx'), '');
  await writeFile(path.join(mockups, 'nested/readme.md'), '');
  await writeFile(path.join(mockups, '_private/Hidden.tsx'), '');
  await writeFile(path.join(mockups, 'nested/_internal/Hidden.tsx'), '');

  assert.deepEqual(await discoverMockupFiles(root), [
    'src/components/mockups/Home.tsx',
    'src/components/mockups/nested/Details.tsx',
  ]);
});

test('mockup discovery returns an empty list when the mockups directory is absent', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'mockup-discovery-empty-'));
  try {
    assert.deepEqual(await discoverMockupFiles(root), []);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
