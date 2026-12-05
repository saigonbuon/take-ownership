import { useState } from 'react'
import { api } from '../api'
import { money } from '../format'
import type { Order } from '../types'
import { useLoad } from '../useLoad'

const statuses: Order['status'][] = ['New', 'Shipping', 'Completed', 'Cancelled']

export default function AdminOrders() {
  const { data: orders, error, reload } = useLoad(api.orders, 'admin-orders', true)
  const [failure, setFailure] = useState('')

  const change = async (code: string, status: Order['status']) => {
    if (status === 'Cancelled' && !window.confirm(`Cancel order ${code}? Its items go back in stock.`)) return
    setFailure('')
    try {
      await api.setStatus(code, status)
    } catch (e) {
      setFailure((e as Error).message)
    }
    reload()
  }

  return (
    <div className="panel table-wrap">
      <h1>Orders</h1>
      {error && <p className="error">{error}</p>}
      {failure && <p className="error" role="alert">{failure}</p>}
      {orders?.length === 0 && <p>No orders yet.</p>}
      {!!orders?.length && (
        <table>
          <thead>
            <tr><th>Order code</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Created</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.code} data-testid="order-row">
                <td className="num">{o.code}</td>
                <td>{o.name}<br /><span className="mono">{o.phone}</span><br />{o.email}<br />{o.address}</td>
                <td>{o.lines.map((l) => <div key={l.product_id}>{l.product_name} x <span className="mono">{l.quantity}</span></div>)}</td>
                <td className="num">{money(o.total)}</td>
                <td>
                  <select aria-label={`Status of ${o.code}`} value={o.status} disabled={o.status === 'Cancelled'}
                    onChange={(e) => change(o.code, e.target.value as Order['status'])}>
                    {statuses.map((status) => <option key={status}>{status}</option>)}
                  </select>
                </td>
                <td className="num">{new Date(o.created_at).toLocaleString('en-GB')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
