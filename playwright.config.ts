import { defineConfig } from '@playwright/test'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const installedChrome =
  process.env.ProgramFiles &&
  existsSync(join(process.env.ProgramFiles, 'Google', 'Chrome', 'Application', 'chrome.exe'))

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  workers: 1,
  use: {
    baseURL: 'http://localhost:4173',
    viewport: { width: 1440, height: 900 },
    browserName: 'chromium',
    channel: process.env.PLAYWRIGHT_CHANNEL ?? (installedChrome ? 'chrome' : undefined),
    launchOptions: { args: ['--enable-unsafe-swiftshader'] },
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run preview -- --host localhost --port 4173 --strictPort',
    url: 'http://localhost:4173',
    timeout: 90_000,
  },
})
