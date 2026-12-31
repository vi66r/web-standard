import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir:'./e2e',
  use:{ baseURL:'http://127.0.0.1:3307', launchOptions: { executablePath:process.env.CHROMIUM_PATH } },
  webServer:{command:'bun run start',env:{PORT:'3307',HOST:'127.0.0.1'},url:'http://127.0.0.1:3307'}
})
