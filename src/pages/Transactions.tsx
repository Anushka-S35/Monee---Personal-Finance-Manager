import { useAuth } from '@/hooks/useAuth'
import { useTransactions } from '@/hooks/useTransactions'
import { useCategories } from '@/hooks/useCategories'
import { useState } from 'react'
import { formatCurrency, getMonthFromDate } from '@/services/calculator'
import { formatDate } from '@/utils/dates'
import { Card, CardBody, CardHeader } from '@/components/Card'
import { Button } from '@/components/Button'
import { Input, Select } from '@/components/Input'
import { Link } from 'react-router-dom'
import { Edit2, Trash2 } from 'lucide-react'

export function Transactions() {
  const { user, loading: authLoading } = useAuth()
  const { transactions, voidTransaction } = useTransactions(user?.id || '')
  const { categories } = useCategories(user?.id || '')

  const [filters, setFilters] = useState({
    type: '',
    category: '',
    month: getMonthFromDate(new Date().toISOString()),
    search: '',
  })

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

  let filtered = transactions

  if (filters.type) {
    filtered = filtered.filter((t) => t.type === filters.type)
  }

  if (filters.category) {
    filtered = filtered.filter((t) => t.category === filters.category)
  }

  if (filters.month) {
    filtered = filtered.filter((t) => getMonthFromDate(t.date) === filters.month)
  }

  if (filters.search) {
    const searchLower = filters.search.toLowerCase()
    filtered = filtered.filter(
      (t) =>
        t.description.toLowerCase().includes(searchLower) ||
        t.category.toLowerCase().includes(searchLower)
    )
  }

  const handleVoid = async (id: string) => {
    if (confirm('Are you sure you want to void this transaction?')) {
      try {
        await voidTransaction(id)
      } catch (err) {
        alert('Failed to void transaction')
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Transactions</h2>
          <p className="text-gray-600">Manage your income and expenses</p>
        </div>
        <Link to="/transactions/add">
          <Button variant="primary">Add Transaction</Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader title="Filters" />
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <Input
              label="Search"
              placeholder="Description or category..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />

            <Select
              label="Type"
              options={[
                { value: '', label: 'All Types' },
                { value: 'income', label: 'Income' },
                { value: 'expense', label: 'Expense' },
              ]}
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            />

            <Select
              label="Category"
              options={[
                { value: '', label: 'All Categories' },
                ...categories.map((c) => ({ value: c.name, label: c.name })),
              ]}
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            />

            <Input
              label="Month"
              type="month"
              value={filters.month}
              onChange={(e) => setFilters({ ...filters, month: e.target.value })}
            />

            <div className="flex items-end">
              <Button
                variant="secondary"
                fullWidth
                onClick={() =>
                  setFilters({
                    type: '',
                    category: '',
                    month: getMonthFromDate(new Date().toISOString()),
                    search: '',
                  })
                }
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Transactions List */}
      <Card>
        <CardHeader title={`Transactions (${filtered.length})`} />
        <CardBody>
          {filtered.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No transactions found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Description</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Category</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Type</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-700">Amount</th>
                    <th className="text-center py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((txn) => (
                    <tr key={txn.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-4">{formatDate(txn.date)}</td>
                      <td className="py-3 px-4">{txn.description}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium">
                          {txn.category}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            txn.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {txn.type}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span
                          className={`font-semibold ${
                            txn.type === 'income' ? 'text-green-600' : 'text-red-600'
                          }`}
                        >
                          {txn.type === 'income' ? '+' : '-'}{formatCurrency(txn.amount)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2 justify-center">
                          <Link to={`/transactions/edit/${txn.id}`} title="Edit">
                            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded">
                              <Edit2 size={16} />
                            </button>
                          </Link>
                          <button
                            onClick={() => handleVoid(txn.id)}
                            title="Void"
                            className="p-1.5 text-orange-600 hover:bg-orange-50 rounded"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  )
}
