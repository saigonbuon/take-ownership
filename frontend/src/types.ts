export type Category = 'laptop' | 'dien-thoai' | 'may-tinh-bang' | 'phu-kien'
export type Grade = 'A' | 'B' | 'C' | 'Parts'

export interface Product {
  id: string
  name: string
  category: Category
  grade: Grade
  battery: number | null
  price: number
  stock: number
  description: string
  image: string | null
}

export type ProductInput = Omit<Product, 'id'>

export interface CartLine {
  product_id: string
  quantity: number
}

export interface Quote {
  lines: { product: Product; quantity: number; line_total: number; problem: string | null }[]
  orderable: boolean
  subtotal: number
  shipping: number
  total: number
}

export interface CustomerDetails {
  name: string
  phone: string
  email: string
  address: string
}

export interface Order extends CustomerDetails {
  code: string
  subtotal: number
  shipping: number
  total: number
  status: 'New' | 'Shipping' | 'Completed' | 'Cancelled'
  created_at: string
  lines: { product_id: string; product_name: string; quantity: number; unit_price: number }[]
}

export interface Overview {
  revenue: number
  orders: number
  low_stock: Product[]
}
