import { existsSync } from 'node:fs';

const configuredPath =
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || process.env.CHROMIUM_PATH;

if (configuredPath && !existsSync(configuredPath)) {
  throw new Error(`Configured Chromium executable does not exist: ${configuredPath}`);
}

export const chromiumExecutablePath =
  configuredPath ||
  ['/repl/tools/bin/chromium', '/usr/bin/chromium', '/usr/bin/chromium-browser']
    .find((candidate) => existsSync(candidate));
