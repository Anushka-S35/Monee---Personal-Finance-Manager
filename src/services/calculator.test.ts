import { describe, it, expect } from 'vitest'
import {
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateCurrentBalance,
  calculateFinancialSummary,
  getMonthFromDate,
  filterTransactionsByMonth,
  calculateMonthlyIncome,
  calculateMonthlyExpenses,
  rupeesToPaise,
  paiseToRupees,
  formatCurrency,
} from './calculator'
import type { Transaction } from '@/types'

const mockTransaction = (overrides?: Partial<Transaction>): Transaction => ({
  id: 'test-1',
  userId: 'user-1',
  amount: 10000, // 100 rupees
  date: '2024-01-15',
  type: 'income',
  category: 'Salary',
  description: 'Test transaction',
  paymentMethod: 'bank',
  isEssential: false,
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-15T10:00:00Z',
  ...overrides,
})

describe('Calculator: Income & Expenses', () => {
  it('should calculate total income', () => {
    const transactions = [
      mockTransaction({ amount: 10000, type: 'income' }),
      mockTransaction({ amount: 20000, type: 'income' }),
      mockTransaction({ amount: 5000, type: 'expense' }),
    ]

    const total = calculateTotalIncome(transactions)
    expect(total).toBe(30000)
  })

  it('should calculate total expenses', () => {
    const transactions = [
      mockTransaction({ amount: 10000, type: 'income' }),
      mockTransaction({ amount: 5000, type: 'expense' }),
      mockTransaction({ amount: 3000, type: 'expense' }),
    ]

    const total = calculateTotalExpenses(transactions)
    expect(total).toBe(8000)
  })

  it('should exclude deleted transactions', () => {
    const transactions = [
      mockTransaction({ amount: 10000, type: 'income' }),
      mockTransaction({ amount: 5000, type: 'income', deletedAt: '2024-01-16T10:00:00Z' }),
      mockTransaction({ amount: 3000, type: 'expense' }),
    ]

    expect(calculateTotalIncome(transactions)).toBe(10000)
    expect(calculateTotalExpenses(transactions)).toBe(3000)
  })

  it('should handle zero transactions', () => {
    expect(calculateTotalIncome([])).toBe(0)
    expect(calculateTotalExpenses([])).toBe(0)
  })
})

describe('Calculator: Balance Calculations', () => {
  it('should calculate current balance with opening balance and transactions', () => {
    const transactions = [
      mockTransaction({ amount: 50000, type: 'income' }),
      mockTransaction({ amount: 20000, type: 'expense' }),
    ]

    const balance = calculateCurrentBalance(100000, transactions)
    // opening: 100000, +income: 50000, -expense: 20000 = 130000
    expect(balance).toBe(130000)
  })

  it('should handle negative balance', () => {
    const transactions = [
      mockTransaction({ amount: 10000, type: 'expense' }),
      mockTransaction({ amount: 20000, type: 'expense' }),
    ]

    const balance = calculateCurrentBalance(5000, transactions)
    // opening: 5000, -10000, -20000 = -25000
    expect(balance).toBe(-25000)
  })

  it('should calculate with no transactions', () => {
    const balance = calculateCurrentBalance(50000, [])
    expect(balance).toBe(50000)
  })
})

describe('Calculator: Monthly Calculations', () => {
  it('should extract month from date', () => {
    expect(getMonthFromDate('2024-01-15')).toBe('2024-01')
    expect(getMonthFromDate('2024-12-25')).toBe('2024-12')
    expect(getMonthFromDate('2023-06-01')).toBe('2023-06')
  })

  it('should filter transactions by month', () => {
    const transactions = [
      mockTransaction({ date: '2024-01-15', amount: 10000, type: 'income' }),
      mockTransaction({ date: '2024-01-20', amount: 5000, type: 'expense' }),
      mockTransaction({ date: '2024-02-10', amount: 15000, type: 'income' }),
    ]

    const january = filterTransactionsByMonth(transactions, '2024-01')
    expect(january).toHaveLength(2)

    const february = filterTransactionsByMonth(transactions, '2024-02')
    expect(february).toHaveLength(1)
  })

  it('should calculate monthly income', () => {
    const transactions = [
      mockTransaction({ date: '2024-01-15', amount: 10000, type: 'income' }),
      mockTransaction({ date: '2024-01-20', amount: 5000, type: 'income' }),
      mockTransaction({ date: '2024-02-10', amount: 15000, type: 'income' }),
    ]

    expect(calculateMonthlyIncome(transactions, '2024-01')).toBe(15000)
    expect(calculateMonthlyIncome(transactions, '2024-02')).toBe(15000)
  })

  it('should calculate monthly expenses', () => {
    const transactions = [
      mockTransaction({ date: '2024-01-15', amount: 5000, type: 'expense' }),
      mockTransaction({ date: '2024-01-20', amount: 3000, type: 'expense' }),
      mockTransaction({ date: '2024-02-10', amount: 8000, type: 'expense' }),
    ]

    expect(calculateMonthlyExpenses(transactions, '2024-01')).toBe(8000)
    expect(calculateMonthlyExpenses(transactions, '2024-02')).toBe(8000)
  })

  it('should exclude deleted transactions from monthly calculations', () => {
    const transactions = [
      mockTransaction({ date: '2024-01-15', amount: 10000, type: 'income' }),
      mockTransaction({
        date: '2024-01-20',
        amount: 5000,
        type: 'income',
        deletedAt: '2024-01-21T10:00:00Z',
      }),
    ]

    expect(calculateMonthlyIncome(transactions, '2024-01')).toBe(10000)
  })
})

describe('Calculator: Financial Summary', () => {
  it('should generate complete financial summary', () => {
    const transactions = [
      mockTransaction({ date: '2024-01-15', amount: 50000, type: 'income' }),
      mockTransaction({ date: '2024-01-20', amount: 10000, type: 'expense' }),
      mockTransaction({ date: '2024-02-10', amount: 30000, type: 'income' }),
    ]

    const summary = calculateFinancialSummary(100000, transactions, '2024-01')

    expect(summary.openingBalance).toBe(100000)
    expect(summary.totalIncome).toBe(80000)
    expect(summary.totalExpenses).toBe(10000)
    expect(summary.currentBalance).toBe(170000) // 100000 + 80000 - 10000
    expect(summary.monthlyIncome).toBe(50000)
    expect(summary.monthlyExpenses).toBe(10000)
    expect(summary.monthlyBalance).toBe(40000)
  })

  it('should use current month when not specified', () => {
    const today = new Date()

    const transactions = [
      mockTransaction({
        date: today.toISOString().split('T')[0],
        amount: 10000,
        type: 'income',
      }),
    ]

    const summary = calculateFinancialSummary(0, transactions)
    expect(summary.monthlyIncome).toBe(10000)
  })
})

describe('Calculator: Currency Conversion', () => {
  it('should convert rupees to paise', () => {
    expect(rupeesToPaise(100)).toBe(10000)
    expect(rupeesToPaise(50.50)).toBe(5050)
    expect(rupeesToPaise(0)).toBe(0)
  })

  it('should convert paise to rupees', () => {
    expect(paiseToRupees(10000)).toBe(100)
    expect(paiseToRupees(5050)).toBe(50.5)
    expect(paiseToRupees(0)).toBe(0)
  })

  it('should format currency correctly', () => {
    expect(formatCurrency(10000)).toBe('₹100.00')
    expect(formatCurrency(5050)).toBe('₹50.50')
    expect(formatCurrency(-10000)).toBe('-₹100.00')
    expect(formatCurrency(0)).toBe('₹0.00')
  })

  it('should handle edge cases in currency formatting', () => {
    expect(formatCurrency(1)).toBe('₹0.01')
    expect(formatCurrency(100)).toBe('₹1.00')
    expect(formatCurrency(-1)).toBe('-₹0.01')
  })
})

describe('Calculator: Refunds and Corrections', () => {
  it('should correctly calculate balance with refunds', () => {
    const transactions = [
      mockTransaction({ amount: 10000, type: 'expense' }),
      mockTransaction({ amount: 10000, type: 'income', description: 'Refund' }),
    ]

    const expenses = calculateTotalExpenses(transactions)
    const income = calculateTotalIncome(transactions)

    expect(expenses).toBe(10000)
    expect(income).toBe(10000)
    expect(calculateCurrentBalance(0, transactions)).toBe(0)
  })
})

describe('Calculator: Multiple Transactions', () => {
  it('should correctly aggregate multiple transactions', () => {
    const transactions = [
      mockTransaction({ amount: 100000, type: 'income', date: '2024-01-01' }),
      mockTransaction({ amount: 50000, type: 'expense', date: '2024-01-05' }),
      mockTransaction({ amount: 50000, type: 'expense', date: '2024-01-10' }),
      mockTransaction({ amount: 30000, type: 'expense', date: '2024-01-15' }),
      mockTransaction({ amount: 20000, type: 'income', date: '2024-01-20' }),
    ]

    expect(calculateTotalIncome(transactions)).toBe(120000)
    expect(calculateTotalExpenses(transactions)).toBe(130000)
    expect(calculateCurrentBalance(100000, transactions)).toBe(90000)
  })
})
