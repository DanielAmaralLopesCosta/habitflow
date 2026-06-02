import { useState, useCallback } from 'react'
import { HabitsProvider, useHabits } from './context/HabitsContext'
import Navbar from './components/Navbar'
import StatsBar from './components/StatsBar'
import HabitCard from './components/HabitCard'
import HabitModal from './components/HabitModal'
import ProgressChart from './components/ProgressChart'
import Toast from './components/Toast'

function Dashboard() {
  const { filteredHabits, habits } = useHabits()
  const [modal, setModal]   = useState(null)   // null | 'add' | habit-object
  const [toast, setToast]   = useState(null)

  const openAdd  = useCallback(() => setModal('add'), [])
  const openEdit = useCallback((h) => setModal(h), [])
  const closeModal = useCallback(() => setModal(null), [])

  const todayName = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long',
  })

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <Navbar onAdd={openAdd} />

      <main className="max-w-5xl mx-auto px-4 py-6">
        {/* Greeting */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white capitalize">
            Olá, Daniel 👋
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 capitalize">{todayName}</p>
        </div>

        {/* Stats */}
        <StatsBar />

        {/* Gráfico de progresso */}
        <ProgressChart />

        {/* Lista de hábitos */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wide">
            Hábitos {filteredHabits.length !== habits.length ? `(${filteredHabits.length}/${habits.length})` : `(${habits.length})`}
          </h2>
        </div>

        {filteredHabits.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-5xl mb-4">🌱</span>
            <p className="font-semibold text-slate-700 dark:text-slate-300 mb-1">Nenhum hábito aqui ainda</p>
            <p className="text-sm text-slate-400 dark:text-slate-500 mb-4">
              {habits.length === 0 ? 'Crie seu primeiro hábito para começar.' : 'Tente outro filtro de categoria.'}
            </p>
            {habits.length === 0 && (
              <button
                onClick={openAdd}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                + Criar primeiro hábito
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredHabits.map(h => (
              <HabitCard key={h.id} habit={h} onEdit={openEdit} onToast={setToast} />
            ))}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 pb-4 text-center">
          <p className="text-xs text-slate-400 dark:text-slate-600">
            HabitFlow · Dados salvos localmente · Nenhum dado enviado para servidores
          </p>
        </footer>
      </main>

      {/* Modal */}
      {modal && (
        <HabitModal
          habit={modal === 'add' ? null : modal}
          onClose={closeModal}
        />
      )}

      {/* Toast */}
      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </div>
  )
}

export default function App() {
  return (
    <HabitsProvider>
      <Dashboard />
    </HabitsProvider>
  )
}
