import { expect, test } from '@playwright/test'

// The app runs without internet. Answer the font requests here so the test does not depend on it.
test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.fulfill({ contentType: 'text/css', body: '' }))
})

test('a customer places an order', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('/')
  await expect(page.getByTestId('product-card')).toHaveCount(10)

  await page.getByRole('link', { name: /Sạc USB-C 20 W/ }).click()
  await page.getByRole('button', { name: 'Add to cart' }).click()
  await expect(page.getByTestId('cart-count')).toHaveText('1')

  await page.getByRole('link', { name: /^Cart/ }).click()
  await page.getByLabel('Quantity of Sạc USB-C 20 W').fill('2')
  await expect(page.getByTestId('cart-count')).toHaveText('2')
  await expect(page.getByTestId('shipping')).toHaveText('30.000 ₫')
  await expect(page.getByTestId('total')).toHaveText('410.000 ₫')

  await page.getByRole('link', { name: 'Checkout' }).click()
  await page.getByRole('button', { name: 'Place order' }).click()
  await expect(page.getByText('Name is required')).toBeVisible()
  await page.getByLabel('Name').fill('An')
  await page.getByLabel('Phone number').fill('0901234567')
  await page.getByLabel('Email').fill('an@example.com')
  await page.getByLabel('Address').fill('1 Le Loi')
  await page.getByRole('button', { name: 'Place order' }).click()

  const code = (await page.getByTestId('order-code').textContent())!
  expect(code).toMatch(/^TO-[A-Z0-9]{6}$/)
  await expect(page.getByTestId('order-total')).toHaveText('410.000 ₫')
  await expect(page.getByTestId('cart-count')).toHaveText('0')

  await page.reload()
  await expect(page.getByTestId('order-code')).toHaveText(code)
  await page.getByRole('link', { name: 'Back to the store' }).click()
  await page.getByRole('link', { name: /Sạc USB-C 20 W/ }).click()
  await expect(page.getByText('In stock: 28')).toBeVisible()

  expect(errors).toEqual([])
})

test('the owner adds a product, edits it and sees the order', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('/admin/products')
  await page.getByRole('button', { name: 'Add product' }).click()
  await page.getByLabel('Name').fill('Test phone')
  await page.getByLabel('Category').selectOption('dien-thoai')
  await page.getByLabel('Battery (%)').fill('70')
  await page.getByLabel('Price (₫)').fill('2000000')
  await page.getByLabel('Stock').fill('1')
  await page.getByRole('button', { name: 'Save product' }).click()
  await expect(page.getByRole('status')).toHaveText('Saved Test phone')

  await page.getByRole('button', { name: 'Edit Test phone' }).click()
  await page.getByLabel('Grade').selectOption('C')
  await page.getByLabel('Battery (%)').fill('66')
  await page.getByRole('button', { name: 'Save product' }).click()

  await page.getByRole('link', { name: 'Store' }).click()
  const card = page.getByRole('link', { name: /Test phone/ })
  await expect(card).toContainText('Grade C')
  await expect(card).toContainText('Battery 66%')

  await page.getByRole('link', { name: 'Admin orders' }).click()
  await expect(page.getByTestId('order-row')).toHaveCount(1)
  await expect(page.getByTestId('order-row')).toContainText('410.000 ₫')

  await page.getByRole('link', { name: 'Overview' }).click()
  await expect(page.getByTestId('revenue')).toHaveText('410.000 ₫')

  page.on('dialog', (dialog) => dialog.accept())
  await page.getByRole('link', { name: 'Admin orders' }).click()
  await page.getByLabel(/^Status of/).selectOption('Cancelled')
  await expect(page.getByLabel(/^Status of/)).toBeDisabled()
  await page.getByRole('link', { name: 'My orders' }).click()
  await page.getByLabel('Phone number').fill('0901234567')
  await page.getByRole('button', { name: 'Find orders' }).click()
  await expect(page.getByRole('cell', { name: 'Cancelled' })).toBeVisible()

  await page.getByRole('link', { name: 'Admin products' }).click()
  await page.getByRole('button', { name: 'Delete Test phone' }).click()
  await expect(page.getByRole('status')).toHaveText('Deleted Test phone')

  expect(errors).toEqual([])
})
