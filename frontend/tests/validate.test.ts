import { describe, expect, it } from 'vitest'
import { required } from '../src/validate'

describe('required', () => {
  it('rejects an empty or blank field', () => {
    expect(required('Name')('')).toBe('Name is required')
    expect(required('Name')('   ')).toBe('Name is required')
    expect(required('Name')(undefined)).toBe('Name is required')
  })

  it('accepts a filled field', () => {
    expect(required('Name')('An')).toBe(true)
  })
})
