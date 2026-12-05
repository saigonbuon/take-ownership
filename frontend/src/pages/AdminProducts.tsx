import { useState } from 'react'
import { api } from '../api'
import { GradeBadge, Photo } from '../components/ProductBits'
import ProductForm from '../components/ProductForm'
import { categoryNames, money } from '../format'
import type { Product } from '../types'
import { useLoad } from '../useLoad'

export default function AdminProducts() {
  const { data: products, error, reload } = useLoad(api.products, 'admin-products', true)
  const [editing, setEditing] = useState<Product | 'new' | null>(null)
  const [message, setMessage] = useState('')

  const open = (target: Product | 'new') => {
    setEditing(target)
    setMessage('')
    window.scrollTo({ top: 0 })
  }

  const remove = async (product: Product) => {
    if (!window.confirm(`Delete ${product.name}?`)) return
    try {
      await api.deleteProduct(product.id)
      setMessage(`Deleted ${product.name}`)
      setEditing(null)
    } catch (e) {
      setMessage((e as Error).message)
    }
    reload()
  }

  return (
    <div className="admin">
      <div className="row">
        <h1>Products</h1>
        <button onClick={() => open('new')}>Add product</button>
      </div>
      {message && <p role="status">{message}</p>}
      {editing && (
        <ProductForm
          key={editing === 'new' ? 'new' : editing.id}
          product={editing === 'new' ? undefined : editing}
          onCancel={() => setEditing(null)}
          onSaved={(saved) => {
            setEditing(null)
            setMessage(`Saved ${saved.name}`)
            reload()
          }}
        />
      )}
      {error && <p className="error">{error}</p>}
      <div className="panel table-wrap">
        <table>
          <thead>
            <tr><th>Photo</th><th>Name</th><th>Category</th><th>Grade</th><th>Battery</th><th>Price</th><th>Stock</th><th></th></tr>
          </thead>
          <tbody>
            {products?.map((p) => (
              <tr key={p.id}>
                <td className="thumb"><Photo product={p} /></td>
                <td>{p.name}</td>
                <td>{categoryNames[p.category]}</td>
                <td><GradeBadge grade={p.grade} /></td>
                <td className="num">{p.battery === null ? '-' : `${p.battery}%`}</td>
                <td className="num">{money(p.price)}</td>
                <td className="num">{p.stock}</td>
                <td>
                  <div className="row">
                    <button className="secondary" aria-label={`Edit ${p.name}`} onClick={() => open(p)}>Edit</button>
                    <button className="danger" aria-label={`Delete ${p.name}`} onClick={() => remove(p)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
