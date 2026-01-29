export interface CryptoCoin {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  price_change_percentage_24h: number | null
  sparkline_in_7d: { price: number[] } | null
}

export async function fetchCryptoPrices(coinCount: 3 | 5 | 10 = 3): Promise<CryptoCoin[]> {
  // In dev we use a proxy (same origin) to avoid CORS; need absolute URL for new URL().
  const base =
    import.meta.env.DEV
      ? `${window.location.origin}/api/coingecko`
      : 'https://api.coingecko.com/api/v3'
  const url = new URL(`${base}/coins/markets`)
  url.searchParams.set('vs_currency', 'usd')
  url.searchParams.set('order', 'market_cap_desc')
  url.searchParams.set('per_page', String(coinCount))
  url.searchParams.set('page', '1')
  url.searchParams.set('sparkline', 'true')
  url.searchParams.set('price_change_percentage', '24h')

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`CoinGecko API error: ${res.status}`)
  const data = await res.json()
  return data as CryptoCoin[]
}
