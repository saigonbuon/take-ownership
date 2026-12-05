import type { CartLine, CustomerDetails, Order, Product, ProductInput, Quote } from './types'

async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const response = await fetch(`/api${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!response.ok) {
    const detail = (await response.json().catch(() => null))?.detail
    const message = Array.isArray(detail) ? detail.map((d) => d.msg).join('. ') : detail
    throw new Error(message || 'The request failed')
  }
  return response.json()
}

export const api = {
  products: () => request<Product[]>('/products'),
  product: (id: string) => request<Product>(`/products/${encodeURIComponent(id)}`),
  saveProduct: (body: ProductInput, id?: string) =>
    request<Product>(id ? `/products/${encodeURIComponent(id)}` : '/products', id ? 'PUT' : 'POST', body),
  images: () => request<string[]>('/images'),
  quote: (lines: CartLine[]) => request<Quote>('/quote', 'POST', { lines }),
  placeOrder: (details: CustomerDetails, lines: CartLine[]) => request<Order>('/orders', 'POST', { ...details, lines }),
  orders: () => request<Order[]>('/orders'),
  order: (code: string) => request<Order>(`/orders/${encodeURIComponent(code)}`),
}
