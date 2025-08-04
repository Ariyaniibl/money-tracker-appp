import React from 'react';
import { useTransactions } from '../contexts/TransactionContext';

export const MonthlyChart: React.FC = () => {
  const { transactions } = useTransactions();

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyExpenses = transactions.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() === currentMonth && 
           date.getFullYear() === currentYear && 
           t.type === 'expense';
  });

  const categoryTotals = monthlyExpenses.reduce((acc, transaction) => {
    if (!acc[transaction.category]) {
      acc[transaction.category] = 0;
    }
    acc[transaction.category] += transaction.amount;
    return acc;
  }, {} as Record<string, number>);

  const totalExpenses = Object.values(categoryTotals).reduce((sum, amount) => sum + amount, 0);

  const categories = [
    { name: 'Food', icon: '🍛', color: 'bg-orange-500' },
    { name: 'Transport', icon: '🚌', color: 'bg-blue-500' },
    { name: 'Shopping', icon: '🛍️', color: 'bg-purple-500' },
    { name: 'Bills', icon: '💡', color: 'bg-yellow-500' },
    { name: 'Health', icon: '💊', color: 'bg-red-500' },
    { name: 'Entertainment', icon: '🎬', color: 'bg-pink-500' },
  ];

  const formatCurrency = (amount: number) => `৳${amount.toLocaleString()}`;

  if (totalExpenses === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Breakdown</h2>
        <div className="text-center py-8">
          <div className="text-gray-400 dark:text-gray-500 mb-2">
            <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <p className="text-gray-500 dark:text-gray-400">No expenses this month</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Breakdown</h2>
      
      {/* Bar Chart */}
      <div className="space-y-4 mb-6">
        {Object.entries(categoryTotals)
          .sort(([,a], [,b]) => b - a)
          .map(([categoryName, amount]) => {
            const categoryData = categories.find(c => c.name === categoryName);
            const percentage = (amount / totalExpenses) * 100;
            
            return (
              <div key={categoryName} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{categoryData?.icon || '💰'}</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{categoryName}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-gray-900 dark:text-white">{formatCurrency(amount)}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">({percentage.toFixed(1)}%)</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${categoryData?.color || 'bg-gray-500'}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
      </div>

      {/* Total */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-gray-900 dark:text-white">Total Monthly Expenses</span>
          <span className="text-lg font-bold text-red-600 dark:text-red-400">{formatCurrency(totalExpenses)}</span>
        </div>
      </div>
    </div>
  );
};