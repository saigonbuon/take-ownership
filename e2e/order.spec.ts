import { expect, test } from '@playwright/test'

test('home page shows the ten sample devices', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByTestId('product-card')).toHaveCount(10)
})
