import { Card } from '@/components/common/Card';
import { formatCurrency } from '@/utils/formatCurrency';
import type { LucideIcon } from 'lucide-react';
import clsx from 'clsx';

interface SummaryCardProps {
  title: string;
  amount: number;
  icon: LucideIcon;
  type: 'income' | 'expense' | 'balance';
}

export const SummaryCard = ({ title, amount, icon: Icon, type }: SummaryCardProps) => {
  const colors = {
    income: 'text-green-600 bg-green-50',
    expense: 'text-red-600 bg-red-50',
    balance: 'text-blue-600 bg-blue-50',
  };

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(amount)}</p>
        </div>
        <div className={clsx('p-3 rounded-full', colors[type])}>
          <Icon size={24} />
        </div>
      </div>
    </Card>
  );
};
