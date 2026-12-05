import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../api'
import { useCart } from '../cart'
import { addToCart, quantityOf } from '../cartLines'
import { BatteryBar, GradeBadge, Photo } from '../components/ProductBits'
import { categoryNames, money } from '../format'
import { useLoad } from '../useLoad'

export default function ProductPage() {
  const { id = '' } = useParams()
  const { data: product, error } = useLoad(() => api.product(id), id)
  const { lines, setLines } = useCart()
  const [quantity, setQuantity] = useState('1')
  const [message, setMessage] = useState('')

  if (error) return <p className="error">{error}</p>
  if (!product) return <p>Loading</p>

  const inCart = quantityOf(lines, product.id)
  const available = Math.max(product.stock - inCart, 0)
  const wanted = Number(quantity)
  const valid = Number.isInteger(wanted) && wanted >= 1 && wanted <= available

  const add = (event: React.FormEvent) => {
    event.preventDefault()
    if (!valid) return
    setLines((current) => addToCart(current, product.id, wanted, product.stock))
    setQuantity('1')
    setMessage('Added to cart')
  }

  return (
    <div className="detail">
      <div className="panel">
        <Photo product={product} />
      </div>
      <div className="panel stack">
        <span>{categoryNames[product.category]}</span>
        <h1>{product.name}</h1>
        <GradeBadge grade={product.grade} withMeaning />
        {product.battery !== null && <BatteryBar value={product.battery} />}
        <span className="price">{money(product.price)}</span>
        <p>{product.description}</p>
        {product.stock === 0 ? (
          <span className="badge sold-out">Sold out</span>
        ) : (
          <>
            <span>In stock: <span className="mono">{product.stock}</span></span>
            <form className="row" onSubmit={add} noValidate>
              <label>
                Quantity
                <input type="number" min={1} max={available} value={quantity} disabled={available === 0}
                  onChange={(e) => { setQuantity(e.target.value); setMessage('') }} />
              </label>
              <button type="submit" disabled={!valid}>Add to cart</button>
            </form>
            {available === 0 && <p>All units in stock are in your cart.</p>}
            {available > 0 && !valid && <p className="error">Enter a quantity from 1 to {available}.</p>}
          </>
        )}
        {message && <p role="status">{message}. <Link to="/cart">View cart</Link></p>}
      </div>
    </div>
  )
}
