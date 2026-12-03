export type TransactionType = 'income' | 'expense'

export interface Category {
  id: string
  name: string
  color: string
  userId: string
  createdAt: string
}

export interface Transaction {
  id: string
  userId: string
  amount: number // in paise (smallest currency unit)
  date: string
  type: TransactionType
  category: string
  description: string
  paymentMethod: string
  isEssential: boolean
  createdAt: string
  updatedAt: string
  deletedAt?: string | null
}

export interface Profile {
  id: string
  userId: string
  openingBalance: number // in paise
  createdAt: string
  updatedAt: string
}

export interface MonthlyBalance {
  month: string
  income: number
  expenses: number
  balance: number
}

export interface FinancialSummary {
  openingBalance: number
  totalIncome: number
  totalExpenses: number
  currentBalance: number
  monthlyIncome: number
  monthlyExpenses: number
  monthlyBalance: number
}
