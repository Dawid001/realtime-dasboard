import { useState, useEffect, useCallback } from 'react'
import { fetchCryptoPrices, type CryptoCoin } from '../api/coingecko'

const REFRESH_MS = 60_000 // 1 minute (CoinGecko free tier is rate-limited)

export type CoinCount = 3 | 5 | 10

export function useCryptoData(coinCount: CoinCount = 3) {
  const [coins, setCoins] = useState<CryptoCoin[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      setError(null)
      setLoading(true)
      const data = await fetchCryptoPrices(coinCount)
      setCoins(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to fetch crypto data')
    } finally {
      setLoading(false)
    }
  }, [coinCount])

  useEffect(() => {
    load()
    const interval = setInterval(load, REFRESH_MS)
    return () => clearInterval(interval)
  }, [load])

  const refetch = useCallback(() => {
    load()
  }, [load])

  return { coins, loading, error, refetch }
}
