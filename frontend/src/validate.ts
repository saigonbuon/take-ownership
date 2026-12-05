/** A field with only spaces counts as empty. */
export const required = (label: string) => (value: string | undefined) =>
  value?.trim() ? true : `${label} is required`

/** Exactly 10 digits starting with 0. */
export const phoneNumber = (value: string | undefined) =>
  !value?.trim() ? 'Phone number is required' : /^0[0-9]{9}$/.test(value.trim()) || 'Enter 10 digits starting with 0, like 0901234567'

export const emailAddress = (value: string | undefined) =>
  !value?.trim() ? 'Email is required' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || 'Enter an email like name@domain.com'
