import { useState, useEffect, useRef } from 'react'
import { Moon, Sun, Download, Plus } from 'lucide-react'
import { useHabits } from '../context/HabitsContext'

const CATEGORIES = ['all', 'saúde', 'estudos', 'desenvolvimento', 'pessoal', 'outro']

export default function Navbar({ onAdd }) {
  const { theme, toggleTheme, filter, setFilter, exportJSON, exportCSV } = useHabits()
  const [exportOpen, setExportOpen] = useState(false)
  const exportRef = useRef(null)

  // Fecha o dropdown ao clicar fora
  useEffect(() => {
    if (!exportOpen) return
    const handler = (e) => {
      if (exportRef.current && !exportRef.current.contains(e.target)) {
        setExportOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    document.addEventListener('touchstart', handler)
    return () => {
      document.removeEventListener('mousedown', handler)
      document.removeEventListener('touchstart', handler)
    }
  }, [exportOpen])

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-5xl mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌱</span>
            <span className="font-bold text-lg tracking-tight">
              Habit<span className="text-blue-500">Flow</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Exportar */}
            <div className="relative" ref={exportRef}>
              <button
                onClick={() => setExportOpen(o => !o)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700
                           text-slate-600 dark:text-slate-400 hover:border-blue-400 hover:text-blue-500 transition-colors"
                aria-label="Exportar dados"
                aria-expanded={exportOpen}
              >
                <Download size={15} />
                <span className="hidden sm:inline">Exportar</span>
              </button>
              {exportOpen && (
                <div className="absolute right-0 top-full mt-1 w-36 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700
                                rounded-lg shadow-lg z-50">
                  <button
                    onClick={() => { exportJSON(); setExportOpen(false) }}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-t-lg"
                  >
                    📄 JSON
                  </button>
                  <button
                    onClick={() => { exportCSV(); setExportOpen(false) }}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-b-lg"
                  >
                    📊 CSV
                  </button>
                </div>
              )}
            </div>

            {/* Dark mode */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:text-blue-500 transition-colors"
              aria-label="Alternar tema"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Novo hábito */}
            <button
              onClick={onAdd}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm"
            >
              <Plus size={16} />
              <span>Novo hábito</span>
            </button>
          </div>
        </div>

        {/* Category filter tabs */}
        <div className="flex gap-1 pb-2 overflow-x-auto scrollbar-thin">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap transition-all ${
                filter === cat
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat === 'all' ? '✦ Todos' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
