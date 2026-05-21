import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { transactionSchema } from '@/utils/validation';
import type { CreateTransactionRequest } from '@/types/transaction.types';
import { useAddTransactionMutation } from '@/features/transactions/transactionsApi';
import { toast } from 'sonner';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/utils/constants';
import { formatDateForApi } from '@/utils/formatDate';
import { useState } from 'react';

interface TransactionFormProps {
  onSuccess: () => void;
}

export const TransactionForm = ({ onSuccess }: TransactionFormProps) => {
  const [addTransaction, { isLoading }] = useAddTransactionMutation();
  const [transactionType, setTransactionType] = useState<'income' | 'expense'>('expense');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateTransactionRequest>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: 'expense',
      date: formatDateForApi(new Date()),
    },
  });

  const categories = transactionType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const onSubmit = async (data: CreateTransactionRequest) => {
    try {
      await addTransaction(data).unwrap();
      toast.success('Transaction added successfully!');
      reset();
      onSuccess();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to add transaction');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Type Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="income"
              {...register('type')}
              onChange={(e) => setTransactionType(e.target.value as 'income' | 'expense')}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Income</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="expense"
              {...register('type')}
              onChange={(e) => setTransactionType(e.target.value as 'income' | 'expense')}
              className="mr-2"
              defaultChecked
            />
            <span className="text-sm text-gray-700">Expense</span>
          </label>
        </div>
        {errors.type && (
          <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
        )}
      </div>

      {/* Category */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
          Category
        </label>
        <select
          id="category"
          {...register('category')}
          className="input-field"
        >
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
        )}
      </div>

      {/* Amount */}
      <div>
        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
          Amount
        </label>
        <input
          id="amount"
          type="number"
          step="0.01"
          {...register('amount', { valueAsNumber: true })}
          className="input-field"
          placeholder="0.00"
        />
        {errors.amount && (
          <p className="mt-1 text-sm text-red-600">{errors.amount.message}</p>
        )}
      </div>

      {/* Date */}
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
          Date
        </label>
        <input
          id="date"
          type="date"
          {...register('date')}
          className="input-field"
        />
        {errors.date && (
          <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full"
      >
        {isLoading ? 'Adding...' : 'Add Transaction'}
      </button>
    </form>
  );
};
