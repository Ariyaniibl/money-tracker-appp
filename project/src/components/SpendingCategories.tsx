import React from 'react';
import { useTransactions } from '../contexts/TransactionContext';

export const SpendingCategories: React.FC = () => {
  const { transactions } = useTransactions();

  const today = new Date().toISOString().split('T')[0];
  const todayExpenses = transactions.filter(t => t.date === today && t.type === 'expense');

  const categoryTotals = todayExpenses.reduce((acc, transaction) => {
    if (!acc[transaction.category]) {
      acc[transaction.category] = 0;
    }
    acc[transaction.category] += transaction.amount;
    return acc;
  }, {} as Record<string, number>);

  const categories = [
    { name: 'Food', icon: '🍛', color: 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400' },
    { name: 'Transport', icon: '🚌', color: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' },
    { name: 'Shopping', icon: '🛍️', color: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400' },
    { name: 'Bills', icon: '💡', color: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400' },
    { name: 'Health', icon: '💊', color: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400' },
    { name: 'Entertainment', icon: '🎬', color: 'bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400' },
  ];

  const formatCurrency = (amount: number) => `৳${amount.toLocaleString()}`;

  if (Object.keys(categoryTotals).length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Today's Spending</h2>
        <div className="text-center py-8">
          <div className="text-gray-400 dark:text-gray-500 mb-2">
            <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          </div>
          <p className="text-gray-500 dark:text-gray-400">No expenses recorded today</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Today's Spending</h2>
      
      <div className="space-y-3">
        {Object.entries(categoryTotals).map(([categoryName, amount]) => {
          const categoryData = categories.find(c => c.name === categoryName);
          return (
            <div key={categoryName} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${categoryData?.color || 'bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-400'}`}>
                  <span className="text-lg">{categoryData?.icon || '💰'}</span>
                </div>
                <span className="font-medium text-gray-900 dark:text-white">{categoryName}</span>
              </div>
              <span className="font-bold text-red-600 dark:text-red-400">{formatCurrency(amount)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};