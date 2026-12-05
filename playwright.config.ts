import { defineConfig } from '@playwright/test'

// The test starts its own app on other ports with its own database.
const env = { SHOP_DB: 'e2e/e2e.db', API_PORT: '8100', WEB_PORT: '5174' }

export default defineConfig({
  testDir: 'e2e',
  workers: 1,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:5174', channel: 'chrome' },
  webServer: [
    {
      command: 'uv run python backend/seed.py && uv run uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8100',
      url: 'http://127.0.0.1:8100/api/products',
      env,
      reuseExistingServer: false,
    },
    { command: 'npm run dev -w frontend', url: 'http://127.0.0.1:5174', env, reuseExistingServer: false },
  ],
})
