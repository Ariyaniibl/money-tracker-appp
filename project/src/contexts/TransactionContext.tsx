import React, { createContext, useContext, useState } from 'react';

export interface Transaction {
  id: string;
  date: string;
  category: string;
  amount: number;
  description: string;
  type: 'income' | 'expense';
  icon: string;
}

export interface DailyBalance {
  date: string;
  startingAmount: number;
}
interface TransactionContextType {
  transactions: Transaction[];
  dailyBalances: DailyBalance[];
  filteredTransactions: Transaction[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  dateRange: string;
  setDateRange: (range: string) => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  setDailyStartingAmount: (date: string, amount: number) => void;
  getTodayStartingAmount: () => number;
  getTodaySpent: () => number;
  getTodayRemaining: () => number;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
};

// Sample data for Bangladesh users
const sampleTransactions: Transaction[] = [
  { id: '1', date: '2025-01-04', category: 'Food', amount: 120, description: 'Lunch at hotel', type: 'expense', icon: 'utensils' },
  { id: '2', date: '2025-01-04', category: 'Transport', amount: 25, description: 'Bus fare to office', type: 'expense', icon: 'bus' },
  { id: '3', date: '2025-01-04', category: 'Salary', amount: 50000, description: 'Monthly salary', type: 'income', icon: 'wallet' },
  { id: '4', date: '2025-01-03', category: 'Food', amount: 80, description: 'Breakfast', type: 'expense', icon: 'coffee' },
  { id: '5', date: '2025-01-03', category: 'Shopping', amount: 1500, description: 'Grocery shopping', type: 'expense', icon: 'shopping-bag' },
  { id: '6', date: '2025-01-03', category: 'Transport', amount: 15, description: 'Rickshaw fare', type: 'expense', icon: 'car' },
  { id: '7', date: '2025-01-02', category: 'Entertainment', amount: 300, description: 'Movie tickets', type: 'expense', icon: 'film' },
  { id: '8', date: '2025-01-02', category: 'Health', amount: 200, description: 'Medicine', type: 'expense', icon: 'heart' },
  { id: '9', date: '2025-01-01', category: 'Food', amount: 150, description: 'New Year dinner', type: 'expense', icon: 'utensils' },
  { id: '10', date: '2025-01-01', category: 'Entertainment', amount: 500, description: 'New Year celebration', type: 'expense', icon: 'party-popper' },
];

export const TransactionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(sampleTransactions);
  const [dailyBalances, setDailyBalances] = useState<DailyBalance[]>([
    { date: '2025-01-04', startingAmount: 5000 },
    { date: '2025-01-03', startingAmount: 4500 },
    { date: '2025-01-02', startingAmount: 4000 },
    { date: '2025-01-01', startingAmount: 3500 },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [dateRange, setDateRange] = useState('current-month');

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '' || transaction.category === selectedCategory;
    
    // Date filtering logic
    const today = new Date();
    const transactionDate = new Date(transaction.date);
    let matchesDate = true;

    if (dateRange === 'current-month') {
      matchesDate = transactionDate.getMonth() === today.getMonth() && 
                   transactionDate.getFullYear() === today.getFullYear();
    } else if (dateRange === 'current-week') {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - today.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      matchesDate = transactionDate >= weekStart && transactionDate <= weekEnd;
    } else if (dateRange === 'today') {
      matchesDate = transactionDate.toDateString() === today.toDateString();
    }

    return matchesSearch && matchesCategory && matchesDate;
  });

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const setDailyStartingAmount = (date: string, amount: number) => {
    setDailyBalances(prev => {
      const existing = prev.find(b => b.date === date);
      if (existing) {
        return prev.map(b => b.date === date ? { ...b, startingAmount: amount } : b);
      } else {
        return [...prev, { date, startingAmount: amount }];
      }
    });
  };

  const getTodayStartingAmount = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayBalance = dailyBalances.find(b => b.date === today);
    return todayBalance?.startingAmount || 0;
  };

  const getTodaySpent = () => {
    const today = new Date().toISOString().split('T')[0];
    return transactions
      .filter(t => t.date === today && t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getTodayRemaining = () => {
    return getTodayStartingAmount() - getTodaySpent();
  };

  return (
    <TransactionContext.Provider value={{
      transactions,
      dailyBalances,
      filteredTransactions,
      searchTerm,
      setSearchTerm,
      selectedCategory,
      setSelectedCategory,
      dateRange,
      setDateRange,
      addTransaction,
      setDailyStartingAmount,
      getTodayStartingAmount,
      getTodaySpent,
      getTodayRemaining
    }}>
      {children}
    </TransactionContext.Provider>
  );
};