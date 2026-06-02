import { useState } from 'react'
import { Flame, Pencil, Trash2, Check, TrendingUp } from 'lucide-react'
import { useHabits } from '../context/HabitsContext'
import { calcStreak, completionRate, toDateStr, getLastNDays } from '../utils/streakUtils'

const COLOR_MAP = {
  blue:   'bg-blue-500',
  green:  'bg-green-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
  pink:   'bg-pink-500',
  red:    'bg-red-500',
}

const RING_MAP = {
  blue:   'ring-blue-400',
  green:  'ring-green-400',
  purple: 'ring-purple-400',
  orange: 'ring-orange-400',
  pink:   'ring-pink-400',
  red:    'ring-red-400',
}

export default function HabitCard({ habit, onEdit, onToast }) {
  const { toggleToday, deleteHabit } = useHabits()
  const [confirmDelete, setConfirmDelete] = useState(false)

  const today   = toDateStr()
  const doneToday = habit.completedDates.includes(today)
  const streak  = calcStreak(habit.completedDates)
  const rate    = completionRate(habit.completedDates, 30)
  const last7   = getLastNDays(habit.completedDates, 7)

  const colorBg   = COLOR_MAP[habit.color] || COLOR_MAP.blue
  const colorRing = RING_MAP[habit.color]  || RING_MAP.blue

  return (
    <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4
                     transition-all duration-200 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700
                     animate-slide-up relative overflow-hidden`}>

      {/* Barra de cor no topo */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 ${colorBg} opacity-60`} />

      <div className="flex items-start justify-between gap-3">
        {/* Emoji + info */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <button
            onClick={() => {
              toggleToday(habit.id)
              onToast?.(doneToday ? `↩️ ${habit.name} desmarcado` : `✅ ${habit.name} concluído!`)
            }}
            aria-label={doneToday ? 'Desmarcar hábito' : 'Marcar como feito hoje'}
            className={`flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-xl
                        transition-all duration-200 ring-2 ring-offset-2 dark:ring-offset-slate-900
                        ${doneToday
                          ? `${colorBg} ${colorRing} shadow-sm scale-95`
                          : 'bg-slate-100 dark:bg-slate-800 ring-transparent hover:ring-slate-300 dark:hover:ring-slate-600'
                        }`}
          >
            {doneToday ? <Check size={18} className="text-white" /> : habit.emoji}
          </button>

          <div className="min-w-0">
            <h3 className={`font-semibold text-sm leading-tight truncate ${doneToday ? 'line-through text-slate-400 dark:text-slate-600' : 'text-slate-900 dark:text-white'}`}>
              {habit.name}
            </h3>
            <span className="text-xs text-slate-400 dark:text-slate-500 capitalize">{habit.category}</span>

            {/* Streak badge */}
            {streak > 0 && (
              <div className="flex items-center gap-1 mt-1">
                <Flame size={11} className="text-orange-400" />
                <span className="text-xs font-medium text-orange-400">{streak} dia{streak !== 1 ? 's' : ''}</span>
              </div>
            )}
          </div>
        </div>

        {/* Ações */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {!confirmDelete ? (
            <>
              <button
                onClick={() => onEdit(habit)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors"
                aria-label="Editar hábito"
              >
                <Pencil size={14} />
              </button>
              <button
                onClick={() => setConfirmDelete(true)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
                aria-label="Deletar hábito"
              >
                <Trash2 size={14} />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-1">
              <button
                onClick={() => deleteHabit(habit.id)}
                className="text-xs px-2 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
              >
                Sim
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                className="text-xs px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded-lg transition-colors"
              >
                Não
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mini heatmap dos últimos 7 dias */}
      <div className="mt-3 flex items-center gap-1.5">
        {last7.map((day) => (
          <div
            key={day.date}
            title={`${day.label}: ${day.done ? 'feito ✓' : 'não feito'}`}
            className={`flex-1 h-1.5 rounded-full transition-all ${
              day.done ? colorBg : 'bg-slate-100 dark:bg-slate-800'
            }`}
          />
        ))}
        <div className="flex items-center gap-1 ml-1">
          <TrendingUp size={11} className="text-slate-400" />
          <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">{rate}%</span>
        </div>
      </div>

      {/* Label dias */}
      <div className="flex gap-1.5 mt-0.5">
        {last7.map((day) => (
          <div key={day.date} className="flex-1 text-center">
            <span className="text-[9px] text-slate-300 dark:text-slate-700">{day.label.split(' ')[0]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
