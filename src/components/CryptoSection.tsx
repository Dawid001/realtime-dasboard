import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import type { CryptoCoin } from '../api/coingecko'
import { CryptoSkeleton } from './CryptoSkeleton'

function CryptoCard({ coin }: { coin: CryptoCoin }) {
  const change = coin.price_change_percentage_24h ?? 0
  const isPositive = change >= 0
  const sparklineData = (coin.sparkline_in_7d?.price ?? []).map((value, i) => ({
    name: i,
    value,
  }))

  return (
    <div className="rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 p-5 backdrop-blur-sm shadow-sm dark:shadow-none">
      <div className="flex items-center gap-3 mb-3">
        <img
          src={coin.image}
          alt={coin.name}
          className="w-10 h-10 rounded-full"
        />
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">{coin.name}</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm uppercase">{coin.symbol}</p>
        </div>
      </div>
      <p className="text-2xl font-bold text-slate-900 dark:text-white">
        ${coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
      <p className={`text-sm mt-1 ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
        {isPositive ? '↑' : '↓'} {Math.abs(change).toFixed(2)}% (24h)
      </p>
      {sparklineData.length > 0 && (
        <div className="h-16 mt-3 -mx-1">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparklineData}>
              <defs>
                <linearGradient id={`grad-${coin.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                }}
                formatter={(value: number | undefined) => [`$${(value ?? 0).toFixed(2)}`, 'Price']}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#22d3ee"
                strokeWidth={1.5}
                fill={`url(#grad-${coin.id})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}

export type CoinCount = 3 | 5 | 10

interface CryptoSectionProps {
  coins: CryptoCoin[]
  loading: boolean
  error: string | null
  coinCount?: CoinCount
  onCoinCountChange?: (count: CoinCount) => void
  onRetry?: () => void
  title?: string
  errorHint?: string
  retryLabel?: string
  top3Label?: string
  top5Label?: string
  top10Label?: string
}

export function CryptoSection({
  coins,
  loading,
  error,
  coinCount = 3,
  onCoinCountChange,
  onRetry,
  title = 'Live crypto (CoinGecko)',
  errorHint = 'Check network or try again later.',
  retryLabel = 'Retry',
  top3Label = 'Top 3',
  top5Label = 'Top 5',
  top10Label = 'Top 10',
}: CryptoSectionProps) {
  if (loading) {
    return (
      <div>
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">{title}</h2>
        <CryptoSkeleton count={coinCount} />
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 p-8 backdrop-blur-sm shadow-sm dark:shadow-none">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">{title}</h2>
        <p className="text-rose-500 dark:text-rose-400 text-sm">{error}</p>
        <p className="text-slate-500 text-xs mt-1">{errorHint}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition-colors"
          >
            {retryLabel}
          </button>
        )}
      </div>
    )
  }

  const gridCols = coins.length <= 3 ? 'sm:grid-cols-3' : coins.length <= 5 ? 'sm:grid-cols-2 lg:grid-cols-5' : 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{title}</h2>
        {onCoinCountChange && (
          <select
            value={coinCount}
            onChange={(e) => onCoinCountChange(Number(e.target.value) as CoinCount)}
            className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value={3}>{top3Label}</option>
            <option value={5}>{top5Label}</option>
            <option value={10}>{top10Label}</option>
          </select>
        )}
      </div>
      <div className={`grid grid-cols-1 ${gridCols} gap-4`}>
        {coins.map((coin) => (
          <CryptoCard key={coin.id} coin={coin} />
        ))}
      </div>
    </div>
  )
}
