

export function formatDate(isoDate) {
  if (!isoDate) return '—'
  const date = new Date(isoDate)
  return date.toLocaleDateString('sk-SK')
}

export function formatPrice(value) {
  const number = Number(value) || 0
  return number.toLocaleString('sk-SK', { style: 'currency', currency: 'EUR' })
}

export function formatKm(value) {
  const number = Number(value) || 0
  return `${number.toLocaleString('sk-SK')} km`
}

// Počet dní od dneška do zadaného dátumu (záporné = už po termíne)
export function daysUntil(isoDate) {
  if (!isoDate) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const target = new Date(isoDate)
  target.setHours(0, 0, 0, 0)
  return Math.round((target - today) / (1000 * 60 * 60 * 24))
}

export function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}
