import { money } from '../format'

export default function Totals({ subtotal, shipping, total }: { subtotal: number; shipping: number; total: number }) {
  return (
    <dl className="summary">
      <dt>Subtotal</dt>
      <dd data-testid="subtotal">{money(subtotal)}</dd>
      <dt>Shipping</dt>
      <dd data-testid="shipping">{money(shipping)}</dd>
      <dt className="grand">Total</dt>
      <dd className="grand" data-testid="total">{money(total)}</dd>
    </dl>
  )
}
