import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { api } from '../api'
import { money } from '../format'
import type { Order } from '../types'
import { phoneNumber } from '../validate'

export default function OrderLookup() {
  const { register, handleSubmit, formState: { errors } } = useForm<{ phone: string }>()
  const [orders, setOrders] = useState<Order[]>()
  const [failure, setFailure] = useState('')

  const find = handleSubmit(async ({ phone }) => {
    setFailure('')
    try {
      setOrders(await api.lookup(phone.trim()))
    } catch (e) {
      setFailure((e as Error).message)
    }
  })

  return (
    <div className="panel table-wrap">
      <h1>Find your orders</h1>
      <form className="row" onSubmit={find} noValidate>
        <label>Phone number<input autoComplete="tel" {...register('phone', { validate: phoneNumber })} /></label>
        <button type="submit">Find orders</button>
      </form>
      {errors.phone && <p className="error" role="alert">{errors.phone.message}</p>}
      {failure && <p className="error" role="alert">{failure}</p>}
      {orders?.length === 0 && <p>No orders for this number.</p>}
      {!!orders?.length && (
        <table>
          <thead><tr><th>Order code</th><th>Items</th><th>Total</th><th>Status</th><th>Created</th></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.code}>
                <td className="num">{o.code}</td>
                <td>{o.lines.map((l) => <div key={l.product_id}>{l.product_name} x <span className="mono">{l.quantity}</span></div>)}</td>
                <td className="num">{money(o.total)}</td>
                <td><span className="badge status">{o.status}</span></td>
                <td className="num">{new Date(o.created_at).toLocaleString('en-GB')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
