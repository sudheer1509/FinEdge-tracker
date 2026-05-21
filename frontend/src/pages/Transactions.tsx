import { useState } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Card } from '@/components/common/Card';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';
import { TransactionForm } from '@/components/features/transactions/TransactionForm';
import { TransactionList } from '@/components/features/transactions/TransactionList';
import {
  useGetTransactionsQuery,
  useDeleteTransactionMutation,
} from '@/features/transactions/transactionsApi';
import { Spinner } from '@/components/common/Spinner';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

const Transactions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: transactions, isLoading } = useGetTransactionsQuery();
  const [deleteTransaction] = useDeleteTransactionMutation();

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await deleteTransaction(id).unwrap();
        toast.success('Transaction deleted successfully!');
      } catch (error: any) {
        toast.error(error?.data?.message || 'Failed to delete transaction');
      }
    }
  };

  const handleSuccess = () => {
    setIsModalOpen(false);
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Spinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Transactions</h1>
            <p className="text-gray-600 mt-1">Manage your income and expenses</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus size={20} className="mr-2" />
            Add Transaction
          </Button>
        </div>

        {/* Transactions List */}
        <Card>
          <TransactionList
            transactions={transactions || []}
            onDelete={handleDelete}
          />
        </Card>
      </div>

      {/* Add Transaction Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Transaction"
      >
        <TransactionForm onSuccess={handleSuccess} />
      </Modal>
    </DashboardLayout>
  );
};

export default Transactions;
