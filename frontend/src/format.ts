import type { Category, Grade } from './types'

export const money = (vnd: number) => `${vnd.toLocaleString('de-DE')} ₫`

export const categoryNames: Record<Category, string> = {
  laptop: 'Laptop',
  'dien-thoai': 'Phone',
  'may-tinh-bang': 'Tablet',
  'phu-kien': 'Accessory',
}

export const gradeMeanings: Record<Grade, string> = {
  A: 'Like new',
  B: 'Light wear',
  C: 'Visible wear',
  Parts: 'For parts',
}

export const gradeLabel = (grade: Grade) => (grade === 'Parts' ? 'Parts' : `Grade ${grade}`)

export const imageUrl = (image: string) => `/${image}`
