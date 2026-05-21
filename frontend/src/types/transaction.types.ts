export type TransactionType = 'income' | 'expense';

export interface Transaction {
  _id: string;
  type: TransactionType;
  category: string;
  amount: number;
  date: string;
}

export interface CreateTransactionRequest {
  type: TransactionType;
  category: string;
  amount: number;
  date?: string;
}

export interface UpdateTransactionRequest extends Partial<CreateTransactionRequest> {}

export interface TransactionFilters {
  type?: TransactionType;
  category?: string;
  startDate?: string;
  endDate?: string;
}
