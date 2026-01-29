import { useState, useEffect, useCallback } from 'react'
import { StatCard } from './components/StatCard'
import { LineChartCard } from './components/LineChartCard'
import { BarChartCard } from './components/BarChartCard'
import { CryptoSection } from './components/CryptoSection'
import { SummaryTable, buildSummaryCSV, downloadCSV } from './components/SummaryTable'
import { Footer } from './components/Footer'
import { useCryptoData, type CoinCount } from './hooks/useCryptoData'
import { useTheme } from './contexts/ThemeContext'
import { useToast } from './contexts/ToastContext'
import { useI18n } from './contexts/I18nContext'
import {
  generateStats,
  generateLineData,
  generateBarData,
  type StatCard as StatCardType,
  type ChartPoint,
  type TimeRangeHours,
} from './data/mockData'

const REFRESH_MS = 4000

function App() {
  const { theme, toggleTheme } = useTheme()
  const { addToast } = useToast()
  const { t, locale, setLocale } = useI18n()
  const [stats, setStats] = useState<StatCardType[]>(generateStats())
  const [lineData, setLineData] = useState<ChartPoint[]>(() => generateLineData(12))
  const [barData] = useState<ChartPoint[]>(generateBarData())
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())
  const [timeRange, setTimeRange] = useState<TimeRangeHours>(12)
  const [coinCount, setCoinCount] = useState<CoinCount>(3)

  const { coins, loading, error, refetch: refetchCrypto } = useCryptoData(coinCount)

  const refreshAll = useCallback(() => {
    setStats(generateStats())
    setLineData(generateLineData(timeRange))
    setLastUpdate(new Date())
    refetchCrypto()
    addToast(t('toast.refreshed'), 'success')
  }, [timeRange, refetchCrypto, addToast, t])

  useEffect(() => {
    setLineData(generateLineData(timeRange))
  }, [timeRange])

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(generateStats())
      setLineData(generateLineData(timeRange))
      setLastUpdate(new Date())
    }, REFRESH_MS)
    return () => clearInterval(interval)
  }, [timeRange])

  const handleExportCSV = useCallback(() => {
    const csv = buildSummaryCSV(stats, coins, new Date())
    downloadCSV(csv, `dashboard-summary-${new Date().toISOString().slice(0, 10)}.csv`)
    addToast(t('toast.csvDownloaded'), 'success')
  }, [stats, coins, addToast, t])

  const isDark = theme === 'dark'

  const timeRangeLabels: Record<TimeRangeHours, string> = {
    6: t('traffic.6h'),
    12: t('traffic.12h'),
    24: t('traffic.24h'),
  }

  return (
    <div className="min-h-screen flex flex-col text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950">
      <header className="border-b border-slate-200 dark:border-slate-700/50 bg-white/80 dark:bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('app.title')}</h1>
          <div className="flex items-center gap-4">
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as 'en' | 'pl' | 'nl')}
              className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
              aria-label="Language"
            >
              <option value="en">{t('lang.en')}</option>
              <option value="pl">{t('lang.pl')}</option>
              <option value="nl">{t('lang.nl')}</option>
            </select>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              title={isDark ? t('header.theme.light') : t('header.theme.dark')}
              aria-label="Toggle theme"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
            <button
              type="button"
              onClick={refreshAll}
              className="px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition-colors"
            >
              {t('header.refresh')}
            </button>
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {t('header.live')} · {t('header.updated')} {lastUpdate.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        <section className="mb-8">
          <CryptoSection
            coins={coins}
            loading={loading}
            error={error}
            coinCount={coinCount}
            onCoinCountChange={setCoinCount}
            onRetry={refetchCrypto}
            title={t('crypto.title')}
            errorHint={t('crypto.errorHint')}
            retryLabel={t('crypto.retry')}
            top3Label={t('crypto.top3')}
            top5Label={t('crypto.top5')}
            top10Label={t('crypto.top10')}
          />
        </section>

        <section className="mb-8">
          <SummaryTable
            stats={stats}
            coins={coins}
            exportedAt={lastUpdate}
            onExportCSV={handleExportCSV}
            summaryTitle={t('summary.title')}
            exportLabel={t('summary.export')}
            metricLabel={t('summary.metric')}
            valueLabel={t('summary.value')}
            changeLabel={t('summary.change')}
            snapshotLabel={t('summary.snapshot')}
          />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <span className="text-slate-700 dark:text-slate-300 font-medium">{t('traffic.label')}</span>
              <div className="flex gap-2">
                {([6, 12, 24] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setTimeRange(value)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      timeRange === value
                        ? 'bg-cyan-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
                    }`}
                  >
                    {timeRangeLabels[value]}
                  </button>
                ))}
              </div>
            </div>
            <LineChartCard
              data={lineData}
              title={`${t('traffic.label')} (${timeRangeLabels[timeRange]})`}
              dark={isDark}
            />
          </div>
          <BarChartCard data={barData} title={t('chart.weekly')} />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
