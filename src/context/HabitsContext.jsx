import { createContext, useContext, useCallback, useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { genId, toDateStr, calcStreak, completionRate } from '../utils/streakUtils'

const HabitsContext = createContext(null)

/* Dados de exemplo para primeiro acesso */
const DEMO_HABITS = [
  {
    id: genId(), name: 'Estudar programação', emoji: '💻',
    category: 'estudos', color: 'blue', completedDates: [toDateStr()],
    createdAt: toDateStr(), targetDays: ['seg','ter','qua','qui','sex'],
  },
  {
    id: genId(), name: 'Exercício físico', emoji: '🏃',
    category: 'saúde', color: 'green', completedDates: [],
    createdAt: toDateStr(), targetDays: ['seg','ter','qua','qui','sex','sab'],
  },
  {
    id: genId(), name: 'Leitura (30 min)', emoji: '📚',
    category: 'desenvolvimento', color: 'purple', completedDates: [toDateStr()],
    createdAt: toDateStr(), targetDays: ['seg','ter','qua','qui','sex','sab','dom'],
  },
]

export function HabitsProvider({ children }) {
  const [habits, setHabits] = useLocalStorage('hf_habits', DEMO_HABITS)
  const [theme, setTheme]   = useLocalStorage('hf_theme', 'dark')
  const [filter, setFilter] = useLocalStorage('hf_filter', 'all')

  /* Aplicar classe dark no <html> */
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme(t => t === 'dark' ? 'light' : 'dark')
  }, [setTheme])

  /* Marcar/desmarcar hábito como feito hoje */
  const toggleToday = useCallback((id) => {
    const today = toDateStr()
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h
      const done = h.completedDates.includes(today)
      return {
        ...h,
        completedDates: done
          ? h.completedDates.filter(d => d !== today)
          : [...h.completedDates, today],
      }
    }))
  }, [setHabits])

  /* Adicionar novo hábito */
  const addHabit = useCallback((data) => {
    setHabits(prev => [...prev, {
      id: genId(),
      createdAt: toDateStr(),
      completedDates: [],
      ...data,
    }])
  }, [setHabits])

  /* Editar hábito */
  const editHabit = useCallback((id, data) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, ...data } : h))
  }, [setHabits])

  /* Deletar hábito */
  const deleteHabit = useCallback((id) => {
    setHabits(prev => prev.filter(h => h.id !== id))
  }, [setHabits])

  /* Hábitos filtrados */
  const filteredHabits = habits.filter(h => filter === 'all' || h.category === filter)

  /* Stats globais */
  const todayStr    = toDateStr()
  const doneToday   = habits.filter(h => h.completedDates.includes(todayStr)).length
  const totalToday  = habits.length
  const topStreak   = habits.reduce((max, h) => Math.max(max, calcStreak(h.completedDates)), 0)
  const avgRate     = habits.length
    ? Math.round(habits.reduce((s, h) => s + completionRate(h.completedDates), 0) / habits.length)
    : 0

  /* Exportar JSON */
  const exportJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(habits, null, 2)], { type: 'application/json' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a'); a.href = url
    a.download = `habitflow-${toDateStr()}.json`; a.click()
    URL.revokeObjectURL(url)
  }, [habits])

  /* Exportar CSV */
  const exportCSV = useCallback(() => {
    const rows = [['Hábito', 'Categoria', 'Streak', 'Taxa 30d', 'Total dias feitos']]
    habits.forEach(h => rows.push([
      h.name, h.category,
      calcStreak(h.completedDates),
      completionRate(h.completedDates) + '%',
      h.completedDates.length,
    ]))
    const csv  = rows.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a'); a.href = url
    a.download = `habitflow-${toDateStr()}.csv`; a.click()
    URL.revokeObjectURL(url)
  }, [habits])

  return (
    <HabitsContext.Provider value={{
      habits, filteredHabits, filter, setFilter, theme, toggleTheme,
      toggleToday, addHabit, editHabit, deleteHabit,
      stats: { doneToday, totalToday, topStreak, avgRate },
      exportJSON, exportCSV,
    }}>
      {children}
    </HabitsContext.Provider>
  )
}

export const useHabits = () => {
  const ctx = useContext(HabitsContext)
  if (!ctx) throw new Error('useHabits must be inside HabitsProvider')
  return ctx
}
