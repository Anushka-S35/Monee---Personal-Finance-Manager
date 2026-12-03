import { useAuth } from '@/hooks/useAuth'
import { useTransactions } from '@/hooks/useTransactions'
import { useCategories } from '@/hooks/useCategories'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, CardBody } from '@/components/Card'
import { Button } from '@/components/Button'
import { Input, Select, TextArea } from '@/components/Input'
import { rupeesToPaise, paiseToRupees } from '@/services/calculator'
import { getToday } from '@/utils/dates'
import { validateDescription } from '@/utils/validation'

export function AddTransaction() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { id: txnId } = useParams()
  const { transactions, addTransaction, updateTransaction } = useTransactions(user?.id || '')
  const { categories } = useCategories(user?.id || '')

  const isEditing = !!txnId
  const existingTxn = isEditing ? transactions.find((t) => t.id === txnId) : null

  const [formData, setFormData] = useState({
    amount: existingTxn ? paiseToRupees(existingTxn.amount).toString() : '',
    date: existingTxn ? existingTxn.date : getToday(),
    type: (existingTxn?.type || 'expense') as 'income' | 'expense',
    category: existingTxn?.category || '',
    description: existingTxn?.description || '',
    paymentMethod: existingTxn?.paymentMethod || 'cash',
    isEssential: existingTxn?.isEssential || false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.amount || isNaN(parseFloat(formData.amount)) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount'
    }

    if (!formData.date) {
      newErrors.date = 'Date is required'
    }

    if (!formData.category) {
      newErrors.category = 'Category is required'
    }

    if (!validateDescription(formData.description)) {
      newErrors.description = 'Description must be 1-500 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm() || !user) return

    setLoading(true)

    try {
      const amountInPaise = rupeesToPaise(parseFloat(formData.amount))

      if (isEditing && existingTxn) {
        await updateTransaction(existingTxn.id, {
          ...formData,
          amount: amountInPaise,
        })
      } else {
        await addTransaction({
          userId: user.id,
          ...formData,
          amount: amountInPaise,
        })
      }

      navigate('/transactions')
    } catch (err) {
      setErrors({
        submit: err instanceof Error ? err.message : 'Failed to save transaction',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">
          {isEditing ? 'Edit Transaction' : 'Add Transaction'}
        </h2>
        <p className="text-gray-600">
          {isEditing ? 'Update transaction details' : 'Create a new income or expense record'}
        </p>
      </div>

      <Card>
        <CardBody>
          <form onSubmit={handleSubmit} className="space-y-4">
            {errors.submit && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                {errors.submit}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Type"
                options={[
                  { value: 'income', label: 'Income' },
                  { value: 'expense', label: 'Expense' },
                ]}
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as 'income' | 'expense' })}
              />

              <Input
                label="Amount (₹)"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                error={errors.amount}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                error={errors.date}
              />

              <Select
                label="Category"
                options={categories.map((c) => ({ value: c.name, label: c.name }))}
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                error={errors.category}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Payment Method"
                options={[
                  { value: 'cash', label: 'Cash' },
                  { value: 'card', label: 'Card' },
                  { value: 'bank', label: 'Bank Transfer' },
                  { value: 'upi', label: 'UPI' },
                  { value: 'other', label: 'Other' },
                ]}
                value={formData.paymentMethod}
                onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
              />

              <div className="flex items-end">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isEssential}
                    onChange={(e) => setFormData({ ...formData, isEssential: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium text-gray-700">Essential Expense</span>
                </label>
              </div>
            </div>

            <TextArea
              label="Description"
              placeholder="Enter transaction details..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              error={errors.description}
              rows={3}
            />

            <div className="flex gap-3 pt-4">
              <Button type="submit" variant="primary" disabled={loading} fullWidth>
                {loading ? 'Saving...' : isEditing ? 'Update Transaction' : 'Add Transaction'}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/transactions')}
                fullWidth
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}
