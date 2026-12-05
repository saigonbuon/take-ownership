import type { Category, Grade, Product } from './types'

export interface Filters {
  search: string
  category: Category | ''
  grade: Grade | ''
}

const fold = (text: string) => text.normalize('NFC').toLocaleLowerCase('vi')

export const sortNames = {
  '': 'Default',
  'price-asc': 'Price, low to high',
  'price-desc': 'Price, high to low',
  'battery-desc': 'Battery, high to low',
  'battery-asc': 'Battery, low to high',
}

export type Sort = keyof typeof sortNames

/** Devices without a battery go last when sorting by battery. */
export function sortProducts(products: Product[], sort: Sort): Product[] {
  if (!sort) return products
  const [key, order] = sort.split('-') as ['price' | 'battery', 'asc' | 'desc']
  const direction = order === 'asc' ? 1 : -1
  return [...products].sort((a, b) => {
    const x = a[key]
    const y = b[key]
    if (x === null || y === null) return Number(x === null) - Number(y === null)
    return (x - y) * direction
  })
}

export function filterProducts(products: Product[], { search, category, grade }: Filters): Product[] {
  const needle = fold(search.trim())
  return products.filter(
    (p) => fold(p.name).includes(needle) && (!category || p.category === category) && (!grade || p.grade === grade),
  )
}
