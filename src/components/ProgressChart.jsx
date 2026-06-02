import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts'
import { useState } from 'react'
import { useHabits } from '../context/HabitsContext'
import { getLastNDays, toDateStr } from '../utils/streakUtils'

/* Tooltip customizado */
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-xs shadow-lg">
      <p className="font-semibold text-slate-900 dark:text-white mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>
      ))}
    </div>
  )
}

export default function ProgressChart() {
  const { habits, theme } = useHabits()
  const [range, setRange] = useState(7)

  if (!habits.length) return null

  const today = toDateStr()
  const isDark = theme === 'dark'

  // Agrega: por dia, quantos hábitos foram feitos
  const days = Array.from({ length: range }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (range - 1 - i))
    const dateStr = d.toISOString().split('T')[0]
    const done = habits.filter(h => h.completedDates.includes(dateStr)).length
    return {
      label: d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }),
      feitos: done,
      total: habits.length,
      taxa: habits.length ? Math.round((done / habits.length) * 100) : 0,
    }
  })

  const axisColor = isDark ? '#475569' : '#94a3b8'
  const gridColor = isDark ? '#1e293b' : '#f1f5f9'

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 mb-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-sm text-slate-900 dark:text-white">Progresso</h2>
        <div className="flex gap-1">
          {[7, 14, 30].map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                range === r
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {r}d
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={days} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorFeitos" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 10, fill: axisColor }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fontSize: 10, fill: axisColor }} tickLine={false} axisLine={false} allowDecimals={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone" dataKey="feitos" name="Hábitos feitos"
            stroke="#3b82f6" strokeWidth={2}
            fill="url(#colorFeitos)" dot={false} activeDot={{ r: 4 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Mini stats por hábito */}
      <div className="mt-4 space-y-2">
        <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wide font-medium">Por hábito — últimos {range} dias</p>
        {habits.map(h => {
          const daysData = getLastNDays(h.completedDates, range)
          const done = daysData.filter(d => d.done).length
          const pct  = Math.round((done / range) * 100)
          return (
            <div key={h.id} className="flex items-center gap-2">
              <span className="text-base w-6 text-center">{h.emoji}</span>
              <span className="text-xs text-slate-600 dark:text-slate-400 w-32 truncate">{h.name}</span>
              <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-500 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-xs font-mono text-slate-400 w-8 text-right">{pct}%</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
