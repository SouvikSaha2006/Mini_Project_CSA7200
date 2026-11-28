import { useState, useEffect, useCallback } from 'react'

/**
 * Generic data-fetching hook.
 * Usage: const { data, loading, error, refetch } = useApi(fetchFn, deps)
 */
export function useApi(fetchFn, deps = []) {
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchFn()
      setData(result)
    } catch (err) {
      setError(err?.response?.data?.detail || err.message || 'Error fetching data')
    } finally {
      setLoading(false)
    }
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { fetch() }, [fetch])

  return { data, loading, error, refetch: fetch }
}

/**
 * Polling hook — re-fetches on an interval.
 */
export function usePolling(fetchFn, intervalMs = 5000, deps = []) {
  const result = useApi(fetchFn, deps)

  useEffect(() => {
    const id = setInterval(result.refetch, intervalMs)
    return () => clearInterval(id)
  }, [intervalMs]) // eslint-disable-line react-hooks/exhaustive-deps

  return result
}
