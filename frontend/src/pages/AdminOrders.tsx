import { api } from '../api'
import { money } from '../format'
import { useLoad } from '../useLoad'

export default function AdminOrders() {
  const { data: orders, error } = useLoad(api.orders, 'admin-orders')

  return (
    <div className="panel table-wrap">
      <h1>Orders</h1>
      {error && <p className="error">{error}</p>}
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
