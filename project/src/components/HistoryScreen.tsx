import React from 'react';
import { Header } from './Header';
import { MonthlySummary } from './MonthlySummary';
import { FilterBar } from './FilterBar';
import { TransactionList } from './TransactionList';

export const HistoryScreen: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-4">
      <Header />
      <div className="px-4 pb-6 space-y-6">
        <MonthlySummary />
        <FilterBar />
        <TransactionList />
      </div>
    </div>
  );
};