export interface Transaction {
  id: string;

  fromAccountId?: string;
  toAccountId?: string;

  amount: number;
  currency: "USD";

  status: TransactionStatus;

  description?: string;

  createdAt: string;
  updatedAt?: string;
}

export type TransactionStatus = "pending" | "success" | "failed" | "reviewed";

export interface TransactionTableProps {
  transactions: Transaction[];
  onRowClick?: (transaction: Transaction) => void;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  loading?: boolean;
}

export interface TransactionFilter {
  searchTerm?: string;
  status?: TransactionStatus;
  dateFrom?: string;
  dateTo?: string;
}
