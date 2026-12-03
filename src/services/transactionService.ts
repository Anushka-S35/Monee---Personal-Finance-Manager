import { db } from '@/db'
import type { Transaction } from '@/types'

export class TransactionService {
  /**
   * Add a new transaction
   */
  static async addTransaction(transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Promise<Transaction> {
    const now = new Date().toISOString()
    const fullTransaction: Transaction = {
      ...transaction,
      id: `txn-${Date.now()}-${Math.random()}`,
      createdAt: now,
      updatedAt: now,
    }

    await db.transactions.add(fullTransaction)
    return fullTransaction
  }

  /**
   * Get all transactions for a user
   */
  static async getTransactions(userId: string): Promise<Transaction[]> {
    return db.transactions.where('userId').equals(userId).reverse().sortBy('date')
  }

  /**
   * Get transactions filtered by date range
   */
  static async getTransactionsByDateRange(
    userId: string,
    startDate: string,
    endDate: string
  ): Promise<Transaction[]> {
    const all = await this.getTransactions(userId)
    return all.filter((t) => !t.deletedAt && t.date >= startDate && t.date <= endDate)
  }

  /**
   * Get transactions by category
   */
  static async getTransactionsByCategory(userId: string, category: string): Promise<Transaction[]> {
    const all = await this.getTransactions(userId)
    return all.filter((t) => !t.deletedAt && t.category === category)
  }

  /**
   * Search transactions by description
   */
  static async searchTransactions(userId: string, query: string): Promise<Transaction[]> {
    const all = await this.getTransactions(userId)
    const lowerQuery = query.toLowerCase()
    return all.filter(
      (t) =>
        !t.deletedAt &&
        (t.description.toLowerCase().includes(lowerQuery) ||
          t.category.toLowerCase().includes(lowerQuery))
    )
  }

  /**
   * Get transactions by type (income/expense)
   */
  static async getTransactionsByType(userId: string, type: 'income' | 'expense'): Promise<Transaction[]> {
    const all = await this.getTransactions(userId)
    return all.filter((t) => !t.deletedAt && t.type === type)
  }

  /**
   * Update a transaction
   */
  static async updateTransaction(id: string, updates: Partial<Transaction>): Promise<void> {
    const transaction = await db.transactions.get(id)
    if (!transaction) {
      throw new Error(`Transaction ${id} not found`)
    }

    await db.transactions.update(id, {
      ...updates,
      updatedAt: new Date().toISOString(),
    })
  }

  /**
   * Soft delete a transaction by marking as deleted (correction/void mechanism)
   */
  static async voidTransaction(id: string): Promise<void> {
    await db.transactions.update(id, {
      deletedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })
  }

  /**
   * Restore a voided transaction
   */
  static async restoreTransaction(id: string): Promise<void> {
    await db.transactions.update(id, {
      deletedAt: null,
      updatedAt: new Date().toISOString(),
    })
  }

  /**
   * Get transaction by ID
   */
  static async getTransaction(id: string): Promise<Transaction | undefined> {
    return db.transactions.get(id)
  }

  /**
   * Get transactions by month (YYYY-MM format)
   */
  static async getTransactionsByMonth(userId: string, month: string): Promise<Transaction[]> {
    const all = await this.getTransactions(userId)
    return all.filter((t) => {
      if (t.deletedAt) return false
      const txMonth = t.date.substring(0, 7)
      return txMonth === month
    })
  }

  /**
   * Get all active transactions (not deleted)
   */
  static async getActiveTransactions(userId: string): Promise<Transaction[]> {
    const all = await this.getTransactions(userId)
    return all.filter((t) => !t.deletedAt)
  }

  /**
   * Get deleted/voided transactions
   */
  static async getDeletedTransactions(userId: string): Promise<Transaction[]> {
    const all = await this.getTransactions(userId)
    return all.filter((t) => t.deletedAt)
  }
}
