import { useEffect, useState } from 'react'

/** Load data when `key` changes. `keepOld` shows the previous data while the next one loads. */
export function useLoad<T>(load: () => Promise<T>, key: string, keepOld = false) {
  const [state, setState] = useState<{ key: string; data?: T; error?: string }>({ key })
  const [version, setVersion] = useState(0)
  useEffect(() => {
    let current = true
    load().then(
      (data) => current && setState({ key, data }),
      (error: Error) => current && setState({ key, error: error.message }),
    )
    return () => {
      current = false
    }
  }, [key, version])
  const shown = keepOld || state.key === key ? state : undefined
  return { data: shown?.data, error: shown?.error, reload: () => setVersion((v) => v + 1) }
}
