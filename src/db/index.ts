import Dexie, { type Table } from 'dexie'
import type { Transaction, Category, Profile } from '@/types'

export class MoneeDB extends Dexie {
  transactions!: Table<Transaction>
  categories!: Table<Category>
  profiles!: Table<Profile>

  constructor() {
    super('MoneeDB')
    this.version(1).stores({
      transactions:
        '++id, userId, [userId+date], [userId+type], [userId+category]',
      categories: '++id, userId',
      profiles: '++id, userId',
    })
  }
}

export const db = new MoneeDB()

// Seed default categories
export async function seedDefaultCategories(userId: string) {
  const existing = await db.categories.where('userId').equals(userId).count()
  if (existing > 0) return

  const defaultCategories = [
    { name: 'Salary', color: '#10b981' },
    { name: 'Freelance', color: '#3b82f6' },
    { name: 'Investment', color: '#f59e0b' },
    { name: 'Other Income', color: '#8b5cf6' },
    { name: 'Food & Groceries', color: '#ef4444' },
    { name: 'Transportation', color: '#f97316' },
    { name: 'Entertainment', color: '#ec4899' },
    { name: 'Utilities', color: '#6366f1' },
    { name: 'Healthcare', color: '#14b8a6' },
    { name: 'Rent/Housing', color: '#d97706' },
    { name: 'Shopping', color: '#a855f7' },
    { name: 'Education', color: '#06b6d4' },
    { name: 'Miscellaneous', color: '#64748b' },
  ]

  const categoriesToAdd = defaultCategories.map((cat) => ({
    id: `${userId}-${Date.now()}-${Math.random()}`,
    userId,
    ...cat,
    createdAt: new Date().toISOString(),
  }))

  await db.categories.bulkAdd(categoriesToAdd)
}

// Initialize user profile
export async function initializeUserProfile(
  userId: string,
  openingBalance: number = 0
) {
  const existing = await db.profiles.where('userId').equals(userId).first()
  if (existing) return existing

  const profile: Profile = {
    id: `profile-${userId}`,
    userId,
    openingBalance,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  await db.profiles.add(profile)
  await seedDefaultCategories(userId)
  return profile
}
