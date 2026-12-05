import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import { useCart } from '../cart'
import { removeLine, setQuantity } from '../cartLines'
import { Photo } from '../components/ProductBits'
import QuantityInput from '../components/QuantityInput'
import Totals from '../components/Totals'
import { money } from '../format'
import { useLoad } from '../useLoad'

export default function Cart() {
  const { lines, setLines } = useCart()
  const { data: quote, error } = useLoad(() => api.quote(lines), JSON.stringify(lines), true)

  useEffect(() => {
    if (!quote) return
    const known = new Set(quote.lines.map((line) => line.product.id))
    if (lines.some((line) => !known.has(line.product_id))) setLines(lines.filter((line) => known.has(line.product_id)))
  }, [quote])

  if (lines.length === 0) return <p className="panel">Your cart is empty. <Link to="/">Browse the store</Link></p>
  if (error) return <p className="error">{error}</p>
  if (!quote) return <p>Loading</p>

  return (
    <div className="columns">
      <div className="panel table-wrap">
        <h1>Cart</h1>
        <table>
          <thead>
            <tr><th>Photo</th><th>Product</th><th>Price</th><th>Quantity</th><th>Amount</th><th></th></tr>
          </thead>
          <tbody>
            {quote.lines.map(({ product, quantity, line_total, problem }) => (
              <tr key={product.id}>
                <td className="thumb"><Photo product={product} /></td>
                <td>
                  <Link to={`/products/${product.id}`}>{product.name}</Link>
                  {problem && <p className="error">{problem}</p>}
                </td>
                <td className="num">{money(product.price)}</td>
                <td>
                  <QuantityInput value={lines.find((l) => l.product_id === product.id)?.quantity ?? quantity} max={product.stock} label={`Quantity of ${product.name}`}
                    onChange={(next) => setLines((current) => setQuantity(current, product.id, next, product.stock))} />
                </td>
                <td className="num">{money(line_total)}</td>
                <td>
                  <button className="secondary" onClick={() => setLines((current) => removeLine(current, product.id))}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="panel">
        <h2>Summary</h2>
        <Totals {...quote} />
        <p>Free shipping from {money(500000)}.</p>
        {quote.orderable ? <Link className="button" to="/checkout">Checkout</Link> : <p className="error">Fix the quantities above to check out.</p>}
      </div>
    </div>
  )
}
