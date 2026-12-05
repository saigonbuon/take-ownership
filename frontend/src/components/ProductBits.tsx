import { gradeLabel, gradeMeanings, imageUrl } from '../format'
import type { Grade, Product } from '../types'

export function GradeBadge({ grade, withMeaning = false }: { grade: Grade; withMeaning?: boolean }) {
  return (
    <span className={`badge grade-${grade}`} title={gradeMeanings[grade]}>
      {gradeLabel(grade)}
      {withMeaning && ` - ${gradeMeanings[grade]}`}
    </span>
  )
}

export function Photo({ product }: { product: Pick<Product, 'name' | 'image'> }) {
  return product.image ? (
    <img className="photo" src={imageUrl(product.image)} alt={product.name} />
  ) : (
    <div className="photo no-photo">No photo</div>
  )
}

export function BatteryBar({ value }: { value: number }) {
  return (
    <div className="battery">
      <div className="battery-track" role="meter" aria-label="Battery health" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
        <div className="battery-fill" style={{ width: `${value}%` }} />
      </div>
      <span className="mono">Battery {value}%</span>
    </div>
  )
}
