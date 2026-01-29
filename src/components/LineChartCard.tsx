import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts'
import type { ChartPoint } from '../data/mockData'

interface LineChartCardProps {
  data: ChartPoint[]
  title: string
  dark?: boolean
}

export function LineChartCard({ data, title, dark = false }: LineChartCardProps) {
  const tooltipBg = dark ? '#1e293b' : '#f8fafc'
  const tooltipBorder = dark ? '#334155' : '#e2e8f0'
  const gridStroke = dark ? '#334155' : '#cbd5e1'
  const axisStroke = dark ? '#94a3b8' : '#64748b'
  const labelColor = dark ? '#e2e8f0' : '#0f172a'
  return (
    <div className="rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 p-5 backdrop-blur-sm shadow-sm dark:shadow-none">
      <h3 className="text-slate-800 dark:text-slate-200 font-semibold mb-4">{title}</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis dataKey="name" stroke={axisStroke} fontSize={12} />
            <YAxis stroke={axisStroke} fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: tooltipBg,
                border: `1px solid ${tooltipBorder}`,
                borderRadius: '8px',
              }}
              labelStyle={{ color: labelColor }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#22d3ee"
              strokeWidth={2}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
