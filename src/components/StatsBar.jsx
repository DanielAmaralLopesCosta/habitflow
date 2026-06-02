import { useHabits } from '../context/HabitsContext'

export default function StatsBar() {
  const { stats, habits } = useHabits()
  const { doneToday, totalToday, topStreak, avgRate } = stats

  const pct = totalToday ? Math.round((doneToday / totalToday) * 100) : 0

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {/* Hoje */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 animate-fade-in">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wide font-medium">Hoje</p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white">
          {doneToday}<span className="text-slate-400 dark:text-slate-600 text-base font-normal">/{totalToday}</span>
        </p>
        <div className="mt-2 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{pct}% concluído</p>
      </div>

      {/* Streak */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 animate-fade-in">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wide font-medium">Melhor streak</p>
        <p className="text-2xl font-bold text-orange-500">
          {topStreak}<span className="text-base font-normal text-slate-400"> dias</span>
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
          {topStreak >= 7 ? '🔥 Em chamas!' : topStreak >= 3 ? '⚡ Bom ritmo' : '💪 Vamos lá'}
        </p>
      </div>

      {/* Taxa média */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 animate-fade-in">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wide font-medium">Taxa 30 dias</p>
        <p className="text-2xl font-bold text-green-500">
          {avgRate}<span className="text-base font-normal text-slate-400">%</span>
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
          {avgRate >= 80 ? '🌟 Excelente!' : avgRate >= 50 ? '📈 Progredindo' : '🎯 Continue!'}
        </p>
      </div>

      {/* Total hábitos */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 animate-fade-in">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wide font-medium">Hábitos ativos</p>
        <p className="text-2xl font-bold text-purple-500">
          {habits.length}<span className="text-base font-normal text-slate-400"> total</span>
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
          {habits.length === 0 ? 'Crie seu primeiro!' : `${doneToday} feitos hoje`}
        </p>
      </div>
    </div>
  )
}
