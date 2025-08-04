import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useTransactions } from '../contexts/TransactionContext';
import { TransactionItem } from './TransactionItem';

export const TransactionList: React.FC = () => {
  const { filteredTransactions } = useTransactions();
  const [collapsedDates, setCollapsedDates] = useState<Set<string>>(new Set());

  // Group transactions by date
  const groupedTransactions = filteredTransactions.reduce((acc, transaction) => {
    const date = transaction.date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(transaction);
    return acc;
  }, {} as Record<string, typeof filteredTransactions>);

  // Sort dates in descending order
  const sortedDates = Object.keys(groupedTransactions).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  const toggleDateCollapse = (date: string) => {
    const newCollapsed = new Set(collapsedDates);
    if (newCollapsed.has(date)) {
      newCollapsed.delete(date);
    } else {
      newCollapsed.add(date);
    }
    setCollapsedDates(newCollapsed);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const getDayTotal = (transactions: typeof filteredTransactions) => {
    const total = transactions.reduce((sum, t) => {
      return t.type === 'expense' ? sum + t.amount : sum - t.amount;
    }, 0);
    return total;
  };

  if (filteredTransactions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
        <div className="text-gray-400 dark:text-gray-500 mb-2">
          <svg className="w-12 h-12 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No transactions found</h3>
        <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filter criteria</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sortedDates.map(date => {
        const transactions = groupedTransactions[date];
        const isCollapsed = collapsedDates.has(date);
        const dayTotal = getDayTotal(transactions);

        return (
          <div key={date} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <button
              onClick={() => toggleDateCollapse(date)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <div className="flex items-center space-x-3">
                {isCollapsed ? (
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{formatDate(date)}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{transactions.length} transaction{transactions.length > 1 ? 's' : ''}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${dayTotal > 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                  ৳{Math.abs(dayTotal).toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {dayTotal > 0 ? 'Spent' : 'Earned'}
                </p>
              </div>
            </button>

            {!isCollapsed && (
              <div className="border-t border-gray-200 dark:border-gray-700">
                {transactions.map(transaction => (
                  <TransactionItem key={transaction.id} transaction={transaction} />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};