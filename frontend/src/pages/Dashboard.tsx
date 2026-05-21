import { DashboardLayout } from '@/layouts/DashboardLayout';
import { SummaryCard } from '@/components/features/dashboard/SummaryCard';
import { useGetMonthlySummaryQuery } from '@/features/summary/summaryApi';
import { useGetTransactionsQuery } from '@/features/transactions/transactionsApi';
import { Spinner } from '@/components/common/Spinner';
import { Card } from '@/components/common/Card';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { getCurrentMonth, getCurrentYear, formatDate } from '@/utils/formatDate';
import { formatCurrency } from '@/utils/formatCurrency';

const Dashboard = () => {
  const { data: summary, isLoading: summaryLoading } = useGetMonthlySummaryQuery({
    month: getCurrentMonth(),
    year: getCurrentYear(),
  });

  const { data: transactions, isLoading: transactionsLoading } = useGetTransactionsQuery();

  if (summaryLoading || transactionsLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Spinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  const recentTransactions = transactions?.slice(0, 5) || [];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's your financial overview.</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SummaryCard
            title="Total Income"
            amount={summary?.totalIncome || 0}
            icon={TrendingUp}
            type="income"
          />
          <SummaryCard
            title="Total Expense"
            amount={summary?.totalExpense || 0}
            icon={TrendingDown}
            type="expense"
          />
          <SummaryCard
            title="Balance"
            amount={summary?.balance || 0}
            icon={Wallet}
            type="balance"
          />
        </div>

        {/* Recent Transactions */}
        <Card title="Recent Transactions">
          {recentTransactions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No transactions yet. Add your first transaction to get started!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {recentTransactions.map((transaction) => (
                    <tr key={transaction._id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(transaction.date)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {transaction.category}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            transaction.type === 'income'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium">
                        <span
                          className={
                            transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                          }
                        >
                          {transaction.type === 'income' ? '+' : '-'}
                          {formatCurrency(transaction.amount)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
