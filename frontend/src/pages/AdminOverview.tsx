import { api } from '../api'
import { money } from '../format'
import { useLoad } from '../useLoad'

export default function AdminOverview() {
  const { data, error } = useLoad(api.overview, 'overview')
  if (error) return <p className="error">{error}</p>
  if (!data) return <p>Loading</p>

  return (
    <div className="admin">
      <h1>Overview</h1>
      <div className="grid">
        <div className="panel">Revenue<div className="price" data-testid="revenue">{money(data.revenue)}</div></div>
        <div className="panel">Orders<div className="price">{data.orders}</div></div>
        <div className="panel">Devices running low<div className="price">{data.low_stock.length}</div></div>
      </div>
      <div className="panel table-wrap">
        <h2>Low stock (3 or fewer)</h2>
        <table>
          <thead><tr><th>Name</th><th>Stock</th></tr></thead>
          <tbody>
            {data.low_stock.map((p) => (
              <tr key={p.id}><td>{p.name}</td><td className="num">{p.stock === 0 ? 'Sold out' : p.stock}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
