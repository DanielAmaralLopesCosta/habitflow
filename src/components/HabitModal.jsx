import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { useHabits } from '../context/HabitsContext'

const EMOJIS = ['💻','📚','🏃','🧘','💧','🥗','🎯','✍️','🎸','🧹','💤','🌿','🔭','🏋️','🎨','🧠']
const COLORS = ['blue','green','purple','orange','pink','red']
const CATS   = ['saúde','estudos','desenvolvimento','pessoal','outro']
const DAYS   = ['seg','ter','qua','qui','sex','sab','dom']

const COLOR_SWATCH = {
  blue:   'bg-blue-500',
  green:  'bg-green-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
  pink:   'bg-pink-500',
  red:    'bg-red-500',
}

const DEFAULTS = {
  name: '', emoji: '🎯', color: 'blue', category: 'estudos',
  targetDays: ['seg','ter','qua','qui','sex'],
}

export default function HabitModal({ habit, onClose }) {
  const { addHabit, editHabit } = useHabits()
  const isEdit = Boolean(habit)

  const [form, setForm] = useState(isEdit ? {
    name: habit.name, emoji: habit.emoji, color: habit.color,
    category: habit.category, targetDays: habit.targetDays ?? DEFAULTS.targetDays,
  } : DEFAULTS)

  const [error, setError] = useState('')

  // Fechar com Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const toggleDay = (d) => setForm(f => ({
    ...f,
    targetDays: f.targetDays.includes(d)
      ? f.targetDays.filter(x => x !== d)
      : [...f.targetDays, d],
  }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) { setError('O nome é obrigatório.'); return }
    if (form.targetDays.length === 0) { setError('Selecione ao menos um dia.'); return }

    isEdit ? editHabit(habit.id, form) : addHabit(form)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      role="dialog" aria-modal="true" aria-label={isEdit ? 'Editar hábito' : 'Novo hábito'}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl
                   border border-slate-200 dark:border-slate-700 animate-slide-up p-5 space-y-4"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-lg">{isEdit ? 'Editar hábito' : 'Novo hábito'}</h2>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Nome */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Nome</label>
          <input
            autoFocus
            type="text"
            value={form.name}
            onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setError('') }}
            placeholder="Ex: Estudar React por 30 minutos"
            maxLength={60}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700
                       bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none
                       focus:ring-2 focus:ring-blue-500 transition"
          />
          {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>

        {/* Emoji picker */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Emoji</label>
          <div className="flex flex-wrap gap-1.5">
            {EMOJIS.map(e => (
              <button
                key={e} type="button" onClick={() => setForm(f => ({ ...f, emoji: e }))}
                className={`text-xl p-1.5 rounded-lg transition-all ${
                  form.emoji === e
                    ? 'bg-blue-100 dark:bg-blue-900 ring-2 ring-blue-400 scale-110'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >{e}</button>
            ))}
          </div>
        </div>

        {/* Cor + Categoria em grid */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Cor</label>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map(c => (
                <button
                  key={c} type="button" onClick={() => setForm(f => ({ ...f, color: c }))}
                  className={`w-7 h-7 rounded-full ${COLOR_SWATCH[c]} transition-all ${
                    form.color === c ? 'ring-2 ring-offset-2 ring-slate-400 scale-110' : 'opacity-70 hover:opacity-100'
                  }`}
                  aria-label={c}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Categoria</label>
            <select
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              className="w-full px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700
                         bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {CATS.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
            </select>
          </div>
        </div>

        {/* Dias alvo */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Repetição</label>
          <div className="flex gap-1.5">
            {DAYS.map(d => (
              <button
                key={d} type="button" onClick={() => toggleDay(d)}
                className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  form.targetDays.includes(d)
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                }`}
              >{d}</button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition-colors shadow-sm"
        >
          {isEdit ? '✓ Salvar alterações' : '+ Criar hábito'}
        </button>
      </form>
    </div>
  )
}
