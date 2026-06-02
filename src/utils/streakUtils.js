/**
 * Utilitários para cálculo de streaks e progresso de hábitos.
 */

/** Retorna a string 'YYYY-MM-DD' para uma data */
export function toDateStr(date = new Date()) {
  return date.toISOString().split('T')[0]
}

/** Verifica se uma data é hoje */
export function isToday(dateStr) {
  return dateStr === toDateStr()
}

/** Verifica se uma data é ontem */
export function isYesterday(dateStr) {
  const y = new Date()
  y.setDate(y.getDate() - 1)
  return dateStr === toDateStr(y)
}

/**
 * Calcula o streak atual (dias consecutivos concluídos, contando de hoje para trás).
 * @param {string[]} completedDates - Array de datas 'YYYY-MM-DD'
 */
export function calcStreak(completedDates) {
  if (!completedDates.length) return 0

  const sorted = [...new Set(completedDates)].sort().reverse()
  const today = toDateStr()
  const yesterday = toDateStr(new Date(Date.now() - 864e5))

  // Streak só conta se o último dia registrado é hoje ou ontem
  if (sorted[0] !== today && sorted[0] !== yesterday) return 0

  let streak = 0
  let cursor = new Date(sorted[0])

  for (const dateStr of sorted) {
    if (dateStr === toDateStr(cursor)) {
      streak++
      cursor.setDate(cursor.getDate() - 1)
    } else {
      break
    }
  }

  return streak
}

/**
 * Retorna dados dos últimos N dias para o gráfico.
 * @param {string[]} completedDates
 * @param {number} days
 */
export function getLastNDays(completedDates, days = 7) {
  const result = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = toDateStr(d)
    result.push({
      date: dateStr,
      label: d.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric' }),
      done: completedDates.includes(dateStr) ? 1 : 0,
    })
  }
  return result
}

/**
 * Calcula taxa de conclusão dos últimos N dias (0–100).
 */
export function completionRate(completedDates, days = 30) {
  const { length } = getLastNDays(completedDates, days).filter(d => d.done)
  return Math.round((length / days) * 100)
}

/** Gera um ID único simples */
export function genId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}
