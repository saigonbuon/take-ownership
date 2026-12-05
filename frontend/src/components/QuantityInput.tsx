import { useState } from 'react'

/** Lets the field be cleared and retyped; only whole numbers of 1 or more reach the cart. */
export default function QuantityInput({ value, max, label, onChange }: { value: number; max: number; label: string; onChange: (value: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <input type="number" min={1} max={max} aria-label={label} value={draft ?? value}
      onBlur={() => setDraft(null)}
      onChange={(e) => {
        const next = Number(e.target.value)
        const usable = Number.isInteger(next) && next >= 1
        setDraft(usable && next > max ? null : e.target.value)
        if (usable) onChange(next)
      }} />
  )
}
