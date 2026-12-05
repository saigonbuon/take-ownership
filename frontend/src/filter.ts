import type { Category, Grade, Product } from './types'

export interface Filters {
  search: string
  category: Category | ''
  grade: Grade | ''
}

const fold = (text: string) => text.normalize('NFC').toLocaleLowerCase('vi')

export function filterProducts(products: Product[], { search, category, grade }: Filters): Product[] {
  const needle = fold(search.trim())
  return products.filter(
    (p) => fold(p.name).includes(needle) && (!category || p.category === category) && (!grade || p.grade === grade),
  )
}
