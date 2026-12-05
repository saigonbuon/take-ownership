import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../api'
import { useCart } from '../cart'
import Totals from '../components/Totals'
import { money } from '../format'
import type { CustomerDetails } from '../types'
import { useLoad } from '../useLoad'
import { emailAddress, phoneNumber, required } from '../validate'

const fields: { name: keyof CustomerDetails; label: string; autoComplete: string }[] = [
  { name: 'name', label: 'Name', autoComplete: 'name' },
  { name: 'phone', label: 'Phone number', autoComplete: 'tel' },
  { name: 'email', label: 'Email', autoComplete: 'email' },
  { name: 'address', label: 'Address', autoComplete: 'street-address' },
]

export default function Checkout() {
  const { lines, setLines } = useCart()
  const navigate = useNavigate()
  const { data: quote, error } = useLoad(() => api.quote(lines), JSON.stringify(lines))
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CustomerDetails>()
  const [refusal, setRefusal] = useState('')

  const place = handleSubmit(async (details) => {
    setRefusal('')
    try {
      const order = await api.placeOrder(details, lines)
      navigate(`/confirmation/${order.code}`)
      setLines([])
    } catch (e) {
      setRefusal((e as Error).message)
    }
  })

  if (lines.length === 0) return <p className="panel">Your cart is empty. <Link to="/">Browse the store</Link></p>

  return (
    <div className="columns">
      <form className="panel stack" onSubmit={place} noValidate>
        <h1>Checkout</h1>
        {fields.map(({ name, label, autoComplete }) => (
          <div key={name}>
            <label>
              {label}
              <input autoComplete={autoComplete} aria-invalid={!!errors[name]} {...register(name, { validate: name === 'phone' ? phoneNumber : name === 'email' ? emailAddress : required(label) })} />
            </label>
            {errors[name] && <p className="error" role="alert">{errors[name].message}</p>}
          </div>
        ))}
        <p>No online payment. You pay when you receive the order.</p>
        {refusal && <p className="error" role="alert">{refusal}. <Link to="/cart">Back to cart</Link></p>}
        <button type="submit" disabled={isSubmitting || !quote?.orderable}>Place order</button>
      </form>
      <div className="panel">
        <h2>Your order</h2>
        {error && <p className="error">{error}</p>}
        {quote?.lines.map(({ product, quantity, line_total, problem }) => (
          <p key={product.id}>
            {product.name} x <span className="mono">{quantity}</span>: <span className="mono">{money(line_total)}</span>
            {problem && <span className="error"> {problem}</span>}
          </p>
        ))}
        {quote && <Totals {...quote} />}
      </div>
    </div>
  )
}
