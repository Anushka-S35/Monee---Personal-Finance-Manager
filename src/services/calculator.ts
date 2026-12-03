import type { Transaction, FinancialSummary } from '@/types'

/**
 * Financial calculation engine using integer arithmetic (paise)
 * Never use floating-point arithmetic for monetary values
 */

export function calculateTotalIncome(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === 'income' && !t.deletedAt)
    .reduce((sum, t) => sum + t.amount, 0)
}

export function calculateTotalExpenses(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === 'expense' && !t.deletedAt)
    .reduce((sum, t) => sum + t.amount, 0)
}

export function calculateCurrentBalance(
  openingBalance: number,
  transactions: Transaction[]
): number {
  const income = calculateTotalIncome(transactions)
  const expenses = calculateTotalExpenses(transactions)
  return openingBalance + income - expenses
}

export function getMonthFromDate(date: string): string {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}

export function filterTransactionsByMonth(
  transactions: Transaction[],
  month: string
): Transaction[] {
  return transactions.filter((t) => {
    if (t.deletedAt) return false
    return getMonthFromDate(t.date) === month
  })
}

export function calculateMonthlyIncome(
  transactions: Transaction[],
  month: string
): number {
  const monthlyTransactions = filterTransactionsByMonth(transactions, month)
  return calculateTotalIncome(monthlyTransactions)
}

export function calculateMonthlyExpenses(
  transactions: Transaction[],
  month: string
): number {
  const monthlyTransactions = filterTransactionsByMonth(transactions, month)
  return calculateTotalExpenses(monthlyTransactions)
}

export function calculateFinancialSummary(
  openingBalance: number,
  transactions: Transaction[],
  currentMonth?: string
): FinancialSummary {
  const month = currentMonth || getMonthFromDate(new Date().toISOString())

  const totalIncome = calculateTotalIncome(transactions)
  const totalExpenses = calculateTotalExpenses(transactions)
  const currentBalance = calculateCurrentBalance(openingBalance, transactions)

  const monthlyIncome = calculateMonthlyIncome(transactions, month)
  const monthlyExpenses = calculateMonthlyExpenses(transactions, month)
  const monthlyBalance = monthlyIncome - monthlyExpenses

  return {
    openingBalance,
    totalIncome,
    totalExpenses,
    currentBalance,
    monthlyIncome,
    monthlyExpenses,
    monthlyBalance,
  }
}

/**
 * Format paise to rupees string
 */
export function formatCurrency(paise: number): string {
  const rupees = Math.abs(paise) / 100
  const formatted = rupees.toFixed(2)
  return paise < 0 ? `-₹${formatted}` : `₹${formatted}`
}

/**
 * Convert rupees to paise
 */
export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100)
}

/**
 * Convert paise to rupees
 */
export function paiseToRupees(paise: number): number {
  return paise / 100
}
