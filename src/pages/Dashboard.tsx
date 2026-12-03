import { useAuth } from '@/hooks/useAuth'
import { useTransactions } from '@/hooks/useTransactions'
import { db } from '@/db'
import { useState, useEffect } from 'react'
import { calculateFinancialSummary, formatCurrency } from '@/services/calculator'
import { Card, CardBody, CardHeader } from '@/components/Card'
import { Button } from '@/components/Button'
import { Link } from 'react-router-dom'
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import type { Profile } from '@/types'

export function Dashboard() {
  const { user, loading: authLoading } = useAuth()
  const { transactions, loading: txnLoading } = useTransactions(user?.id || '')
  const [profile, setProfile] = useState<Profile | null>(null)

  useEffect(() => {
    if (user?.id) {
      db.profiles.where('userId').equals(user.id).first().then((p) => setProfile(p || null))
    }
  }, [user?.id])

  if (authLoading || txnLoading) {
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

  const summary = calculateFinancialSummary(profile?.openingBalance || 0, transactions)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h2>
        <p className="text-gray-600">Welcome to MONEE - Your Personal Finance Manager</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Current Balance */}
        <Card>
          <CardBody className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Current Balance</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(summary.currentBalance)}
              </p>
            </div>
            <Wallet className="text-blue-600" size={24} />
          </CardBody>
        </Card>

        {/* Total Income */}
        <Card>
          <CardBody className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Income</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                {formatCurrency(summary.totalIncome)}
              </p>
            </div>
            <TrendingUp className="text-green-600" size={24} />
          </CardBody>
        </Card>

        {/* Total Expenses */}
        <Card>
          <CardBody className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Expenses</p>
              <p className="text-2xl font-bold text-red-600 mt-1">
                {formatCurrency(summary.totalExpenses)}
              </p>
            </div>
            <TrendingDown className="text-red-600" size={24} />
          </CardBody>
        </Card>

        {/* Opening Balance */}
        <Card>
          <CardBody className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Opening Balance</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(summary.openingBalance)}
              </p>
            </div>
            <Wallet className="text-gray-600" size={24} />
          </CardBody>
        </Card>
      </div>

      {/* Monthly Summary */}
      <Card>
        <CardHeader title="This Month" subtitle="Current month summary" />
        <CardBody>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-600">Income</p>
              <p className="text-xl font-bold text-green-600 mt-1">
                {formatCurrency(summary.monthlyIncome)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Expenses</p>
              <p className="text-xl font-bold text-red-600 mt-1">
                {formatCurrency(summary.monthlyExpenses)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Balance</p>
              <p className={`text-xl font-bold mt-1 ${summary.monthlyBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(summary.monthlyBalance)}
              </p>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Recent Transactions */}
      <Card>
        <CardHeader title="Recent Transactions" subtitle="Last 5 transactions" />
        <CardBody>
          {transactions.length === 0 ? (
            <p className="text-gray-500 text-center py-6">No transactions yet.</p>
          ) : (
            <div className="space-y-3">
              {transactions.slice(0, 5).map((txn) => (
                <div key={txn.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{txn.description}</p>
                    <p className="text-xs text-gray-500">{txn.category}</p>
                  </div>
                  <p className={`font-bold ${txn.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                    {txn.type === 'income' ? '+' : '-'}{formatCurrency(txn.amount)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Link to="/transactions/add" className="flex-1">
          <Button fullWidth variant="primary">
            Add Transaction
          </Button>
        </Link>
        <Link to="/transactions" className="flex-1">
          <Button fullWidth variant="secondary">
            View All Transactions
          </Button>
        </Link>
      </div>
    </div>
  )
}
