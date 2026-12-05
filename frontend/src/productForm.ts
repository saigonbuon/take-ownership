import type { Category, Grade, Product, ProductInput } from './types'

/** Form fields hold text; this is where they become a product. */
export interface ProductFields {
  name: string
  category: Category
  grade: Grade
  battery: string
  price: string
  stock: string
  description: string
  image: string
}

export const needsBattery = (category: Category) => category !== 'phu-kien'

/** A whole number from 0 to max, otherwise the message. */
export const wholeNumber = (label: string, max = Number.MAX_SAFE_INTEGER) => (value: string) => {
  const ok = /^\d+$/.test(value.trim()) && Number(value) <= max
  if (ok) return true
  return max === Number.MAX_SAFE_INTEGER ? `${label} must be a whole number, 0 or more` : `${label} must be a whole number from 0 to ${max}`
}

export const toFields = (product?: Product): ProductFields => ({
  name: product?.name ?? '',
  category: product?.category ?? 'laptop',
  grade: product?.grade ?? 'A',
  battery: product?.battery?.toString() ?? '',
  price: product?.price.toString() ?? '',
  stock: product?.stock.toString() ?? '',
  description: product?.description ?? '',
  image: product?.image ?? '',
})

export const toInput = (fields: ProductFields): ProductInput => ({
  name: fields.name.trim(),
  category: fields.category,
  grade: fields.grade,
  battery: needsBattery(fields.category) ? Number(fields.battery) : null,
  price: Number(fields.price),
  stock: Number(fields.stock),
  description: fields.description.trim(),
  image: fields.image || null,
})
