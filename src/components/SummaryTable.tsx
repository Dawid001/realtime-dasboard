import type { StatCard } from '../data/mockData'
import type { CryptoCoin } from '../api/coingecko'

interface SummaryTableProps {
  stats: StatCard[]
  coins: CryptoCoin[]
  exportedAt: Date
  onExportCSV: () => void
  summaryTitle?: string
  exportLabel?: string
  metricLabel?: string
  valueLabel?: string
  changeLabel?: string
  snapshotLabel?: string
}

export function SummaryTable({
  stats,
  coins,
  exportedAt,
  onExportCSV,
  summaryTitle = 'Summary',
  exportLabel = 'Export CSV',
  metricLabel = 'Metric',
  valueLabel = 'Value',
  changeLabel = 'Change',
  snapshotLabel = 'Snapshot at',
}: SummaryTableProps) {
  return (
    <div className="rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 p-5 backdrop-blur-sm shadow-sm dark:shadow-none">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{summaryTitle}</h2>
        <button
          type="button"
          onClick={onExportCSV}
          className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition-colors"
        >
          {exportLabel}
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-600">
              <th className="text-left py-2 text-slate-600 dark:text-slate-400 font-medium">{metricLabel}</th>
              <th className="text-left py-2 text-slate-600 dark:text-slate-400 font-medium">{valueLabel}</th>
              <th className="text-left py-2 text-slate-600 dark:text-slate-400 font-medium">{changeLabel}</th>
            </tr>
          </thead>
          <tbody className="text-slate-800 dark:text-slate-200">
            {stats.map((stat) => (
              <tr key={stat.label} className="border-b border-slate-100 dark:border-slate-700">
                <td className="py-2">{stat.label}</td>
                <td className="py-2">{stat.value}</td>
                <td className="py-2">{stat.change >= 0 ? '+' : ''}{stat.change}%</td>
              </tr>
            ))}
            {coins.map((coin) => (
              <tr key={coin.id} className="border-b border-slate-100 dark:border-slate-700">
                <td className="py-2">{coin.name} ({coin.symbol})</td>
                <td className="py-2">${coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                <td className="py-2">
                  {coin.price_change_percentage_24h != null
                    ? `${coin.price_change_percentage_24h >= 0 ? '+' : ''}${coin.price_change_percentage_24h.toFixed(2)}%`
                    : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500 mt-3">{snapshotLabel} {exportedAt.toLocaleString()}</p>
    </div>
  )
}

export function buildSummaryCSV(stats: StatCard[], coins: CryptoCoin[], exportedAt: Date): string {
  const rows: string[] = [
    'Metric,Value,Change',
    ...stats.map((s) => `"${s.label}",${s.value},${s.change}%`),
    ...coins.map((c) => `"${c.name} (${c.symbol})",$${c.current_price.toFixed(2)},${c.price_change_percentage_24h != null ? `${c.price_change_percentage_24h.toFixed(2)}%` : ''}`),
    '',
    `Exported,${exportedAt.toISOString()}`,
  ]
  return rows.join('\n')
}

export function downloadCSV(content: string, filename: string) {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
