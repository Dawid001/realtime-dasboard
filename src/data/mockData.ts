export interface StatCard {
  label: string
  value: string
  change: number
  changeLabel: string
}

export interface ChartPoint {
  name: string
  value: number
  uv?: number
}

export const generateStats = (): StatCard[] => [
  { label: 'Total Revenue', value: '$42,891', change: 12.5, changeLabel: 'vs last month' },
  { label: 'Active Users', value: '2,340', change: 8.2, changeLabel: 'vs last week' },
  { label: 'Conversion Rate', value: '3.24%', change: -2.1, changeLabel: 'vs last month' },
  { label: 'Avg. Session', value: '4m 32s', change: 5.7, changeLabel: 'vs last week' },
]

export type TimeRangeHours = 6 | 12 | 24

function getPointCount(hours: TimeRangeHours): number {
  if (hours === 6) return 7
  if (hours === 12) return 12
  return 24
}

export const generateLineData = (hours: TimeRangeHours = 12): ChartPoint[] => {
  const now = new Date()
  const count = getPointCount(hours)
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(now)
    d.setHours(d.getHours() - (count - 1 - i))
    return {
      name: d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      value: 30 + Math.random() * 50 + i * 2,
      uv: 40 + Math.random() * 40,
    }
  })
}

export const generateBarData = (): ChartPoint[] => [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 600 },
  { name: 'Thu', value: 800 },
  { name: 'Fri', value: 500 },
  { name: 'Sat', value: 700 },
  { name: 'Sun', value: 450 },
]
