import { useAuth } from '@/hooks/useAuth'
import { useCategories } from '@/hooks/useCategories'
import { useState } from 'react'
import { Card, CardBody, CardHeader } from '@/components/Card'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { Trash2, Plus } from 'lucide-react'
import { validateCategoryName, validateColor } from '@/utils/validation'

const COLOR_PALETTE = [
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16',
  '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
  '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
  '#ec4899', '#f43f5e', '#64748b', '#6b7280', '#fbbf24',
]

export function Categories() {
  const { user, loading: authLoading } = useAuth()
  const { categories, addCategory, deleteCategory } = useCategories(user?.id || '')

  const [newCategory, setNewCategory] = useState({
    name: '',
    color: '#3b82f6',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  if (authLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">Loading...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <p className="text-gray-500">Please log in to continue.</p>
      </div>
    )
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!validateCategoryName(newCategory.name)) {
      newErrors.name = 'Category name must be 1-100 characters'
    }

    if (!validateColor(newCategory.color)) {
      newErrors.color = 'Invalid color'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleAddCategory = async () => {
    if (!validateForm()) return

    setLoading(true)

    try {
      await addCategory(newCategory.name, newCategory.color)
      setNewCategory({ name: '', color: '#3b82f6' })
      setErrors({})
    } catch (err) {
      setErrors({
        submit: err instanceof Error ? err.message : 'Failed to add category',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteCategory = async (id: string) => {
    if (confirm('Are you sure you want to delete this category?')) {
      try {
        await deleteCategory(id)
      } catch (err) {
        alert('Failed to delete category')
      }
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Categories</h2>
        <p className="text-gray-600">Manage transaction categories</p>
      </div>

      {/* Add Category Form */}
      <Card>
        <CardHeader title="Add New Category" />
        <CardBody>
          <div className="space-y-4">
            {errors.submit && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                {errors.submit}
              </div>
            )}

            <div className="flex gap-4 items-end">
              <Input
                label="Category Name"
                placeholder="e.g., Groceries"
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                error={errors.name}
                className="flex-1"
              />

              <div className="flex items-end gap-2">
                <div
                  className="w-10 h-10 rounded border-2 border-gray-300"
                  style={{ backgroundColor: newCategory.color }}
                />
                <select
                  value={newCategory.color}
                  onChange={(e) => setNewCategory({ ...newCategory, color: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {COLOR_PALETTE.map((color) => (
                    <option key={color} value={color}>
                      Color
                    </option>
                  ))}
                </select>
              </div>

              <Button
                onClick={handleAddCategory}
                disabled={loading}
                variant="primary"
                className="whitespace-nowrap"
              >
                <Plus size={18} className="inline mr-2" />
                Add
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Categories List */}
      <Card>
        <CardHeader title={`Categories (${categories.length})`} />
        <CardBody>
          {categories.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No categories yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="p-4 border border-gray-200 rounded-lg flex items-center justify-between hover:shadow-sm transition"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-6 h-6 rounded"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="font-medium text-gray-900">{cat.name}</span>
                  </div>
                  <button
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                    title="Delete category"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  )
}
