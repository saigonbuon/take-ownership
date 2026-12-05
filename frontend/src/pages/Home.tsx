import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import { GradeBadge, Photo } from '../components/ProductBits'
import { filterProducts, sortNames, sortProducts, type Filters, type Sort } from '../filter'
import { categoryNames, gradeMeanings, money } from '../format'
import { useLoad } from '../useLoad'

export default function Home() {
  const { data, error } = useLoad(api.products, 'products')
  const [filters, setFilters] = useState<Filters>({ search: '', category: '', grade: '' })
  const set = (patch: Partial<Filters>) => setFilters({ ...filters, ...patch })
  const [sort, setSort] = useState<Sort>('')
  const shown = data && sortProducts(filterProducts(data, filters), sort)

  return (
    <>
      <p className="tagline">Refurbished devices with their condition and battery health shown.</p>
      <div className="panel filters">
        <label>
          Search
          <input type="search" value={filters.search} placeholder="Product name" onChange={(e) => set({ search: e.target.value })} />
        </label>
        <label>
          Category
          <select value={filters.category} onChange={(e) => set({ category: e.target.value as Filters['category'] })}>
            <option value="">All categories</option>
            {Object.entries(categoryNames).map(([value, name]) => (
              <option key={value} value={value}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          Grade
          <select value={filters.grade} onChange={(e) => set({ grade: e.target.value as Filters['grade'] })}>
            <option value="">All grades</option>
            {Object.entries(gradeMeanings).map(([value, meaning]) => (
              <option key={value} value={value}>{value} - {meaning}</option>
            ))}
          </select>
        </label>
        <label>
          Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            {Object.entries(sortNames).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
          </select>
        </label>
      </div>
      {error && <p className="error">{error}</p>}
      {shown?.length === 0 && <p>No products match.</p>}
      <div className="grid">
        {shown?.map((p) => (
          <Link key={p.id} to={`/products/${p.id}`} className="panel card" data-testid="product-card">
            <Photo product={p} />
            <h2>{p.name}</h2>
            <div className="meta">
              <GradeBadge grade={p.grade} />
              {p.battery !== null && <span className="mono">Battery {p.battery}%</span>}
            </div>
            <div className="meta">
              <span className="price">{money(p.price)}</span>
              {p.stock === 0 && <span className="badge sold-out">Sold out</span>}
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
