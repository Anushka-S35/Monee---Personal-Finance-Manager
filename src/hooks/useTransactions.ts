import { useState, useEffect } from 'react'
import { TransactionService } from '@/services/transactionService'
import type { Transaction } from '@/types'

export function useTransactions(userId: string) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadTransactions = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await TransactionService.getActiveTransactions(userId)
      setTransactions(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load transactions')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (userId) {
      loadTransactions()
    }
  }, [userId])

  const addTransaction = async (transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newTxn = await TransactionService.addTransaction(transaction)
      setTransactions((prev) => [newTxn, ...prev])
      return newTxn
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add transaction')
      throw err
    }
  }

  const updateTransaction = async (id: string, updates: Partial<Transaction>) => {
    try {
      await TransactionService.updateTransaction(id, updates)
      setTransactions((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update transaction')
      throw err
    }
  }

  const voidTransaction = async (id: string) => {
    try {
      await TransactionService.voidTransaction(id)
      await loadTransactions()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to void transaction')
      throw err
    }
  }

  const restoreTransaction = async (id: string) => {
    try {
      await TransactionService.restoreTransaction(id)
      await loadTransactions()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to restore transaction')
      throw err
    }
  }

  return {
    transactions,
    loading,
    error,
    addTransaction,
    updateTransaction,
    voidTransaction,
    restoreTransaction,
    reload: loadTransactions,
  }
}
