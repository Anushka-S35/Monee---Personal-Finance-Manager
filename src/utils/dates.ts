/**
 * Date utility functions
 */

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatDateTime(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getToday(): string {
  const date = new Date()
  return date.toISOString().split('T')[0]
}

export function getMonthStart(date: string = getToday()): string {
  const d = new Date(date)
  d.setDate(1)
  return d.toISOString().split('T')[0]
}

export function getMonthEnd(date: string = getToday()): string {
  const d = new Date(date)
  d.setMonth(d.getMonth() + 1)
  d.setDate(0)
  return d.toISOString().split('T')[0]
}

export function getMonthString(date: string = getToday()): string {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}

export function getMonthDisplay(monthString: string): string {
  const [year, month] = monthString.split('-')
  const date = new Date(`${year}-${month}-01`)
  return date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
}

export function addMonths(date: string, months: number): string {
  const d = new Date(date)
  d.setMonth(d.getMonth() + months)
  return d.toISOString().split('T')[0]
}

export function subtractMonths(date: string, months: number): string {
  return addMonths(date, -months)
}
