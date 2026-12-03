import { db } from '@/db'
import type { Category } from '@/types'

export class CategoryService {
  /**
   * Get all categories for a user
   */
  static async getCategories(userId: string): Promise<Category[]> {
    return db.categories.where('userId').equals(userId).toArray()
  }

  /**
   * Add a new category
   */
  static async addCategory(
    userId: string,
    name: string,
    color: string
  ): Promise<Category> {
    const category: Category = {
      id: `cat-${Date.now()}-${Math.random()}`,
      userId,
      name,
      color,
      createdAt: new Date().toISOString(),
    }

    await db.categories.add(category)
    return category
  }

  /**
   * Update a category
   */
  static async updateCategory(id: string, updates: Partial<Category>): Promise<void> {
    const category = await db.categories.get(id)
    if (!category) {
      throw new Error(`Category ${id} not found`)
    }

    await db.categories.update(id, updates)
  }

  /**
   * Delete a category
   */
  static async deleteCategory(id: string): Promise<void> {
    await db.categories.delete(id)
  }

  /**
   * Get category by name
   */
  static async getCategoryByName(userId: string, name: string): Promise<Category | undefined> {
    const categories = await this.getCategories(userId)
    return categories.find((c) => c.name === name)
  }

  /**
   * Check if category exists
   */
  static async categoryExists(userId: string, name: string): Promise<boolean> {
    const cat = await this.getCategoryByName(userId, name)
    return !!cat
  }
}
