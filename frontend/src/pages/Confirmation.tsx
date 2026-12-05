import { Link, useParams } from 'react-router-dom'
import { api } from '../api'
import { money } from '../format'
import { useLoad } from '../useLoad'

export default function Confirmation() {
  const { code = '' } = useParams()
  const { data: order, error } = useLoad(() => api.order(code), code)

  if (error) return <p className="error">{error}</p>
  if (!order) return <p>Loading</p>

  return (
    <div className="panel stack">
      <h1>Order placed</h1>
      <p>Order code: <strong className="mono" data-testid="order-code">{order.code}</strong></p>
      <p>Total: <strong className="mono" data-testid="order-total">{money(order.total)}</strong></p>
      <Link className="button" to="/">Back to the store</Link>
    </div>
  )
}
