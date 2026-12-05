/** A field with only spaces counts as empty. */
export const required = (label: string) => (value: string | undefined) =>
  value?.trim() ? true : `${label} is required`
