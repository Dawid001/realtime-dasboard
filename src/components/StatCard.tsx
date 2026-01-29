interface StatCardProps {
  label: string
  value: string
  change: number
  changeLabel: string
}

export function StatCard({ label, value, change, changeLabel }: StatCardProps) {
  const isPositive = change >= 0
  return (
    <div className="rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 p-5 backdrop-blur-sm shadow-sm dark:shadow-none">
      <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{label}</p>
      <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
      <p className="text-sm mt-2 flex items-center gap-1">
        <span className={isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
          {isPositive ? '↑' : '↓'} {Math.abs(change)}%
        </span>
        <span className="text-slate-500">{changeLabel}</span>
      </p>
    </div>
  )
}
