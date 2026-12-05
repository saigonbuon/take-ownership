import { expect, test } from '@playwright/test'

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

  await page.getByRole('link', { name: 'Back to the store' }).click()
  await page.getByRole('link', { name: /Sạc USB-C 20 W/ }).click()
  await expect(page.getByText('In stock: 28')).toBeVisible()

  expect(errors).toEqual([])
})
