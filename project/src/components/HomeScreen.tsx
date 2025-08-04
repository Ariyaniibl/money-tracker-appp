import React from 'react';
import { Calendar, Plus, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useTransactions } from '../contexts/TransactionContext';
import { SpendingCategories } from './SpendingCategories';
import { MonthlyChart } from './MonthlyChart';

interface HomeScreenProps {
  onAddEntry: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onAddEntry }) => {
  const { getTodayStartingAmount, getTodaySpent, getTodayRemaining } = useTransactions();

  const todayStarting = getTodayStartingAmount();
  const todaySpent = getTodaySpent();
  const todayRemaining = getTodayRemaining();

  const formatCurrency = (amount: number) => `৳${amount.toLocaleString()}`;

  const currentDate = new Date();
  const monthYear = currentDate.toLocaleDateString('en-GB', { 
    month: 'long', 
    year: 'numeric' 
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">{monthYear}</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">Track your daily expenses</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Daily Summary Cards */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Today's Summary</h2>
          
          <div className="grid grid-cols-1 gap-4">
            {/* Total Money Today */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                  <Wallet className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Money Today</p>
                  <p className="text-2xl font-bold text-green-700 dark:text-green-300">{formatCurrency(todayStarting)}</p>
                </div>
              </div>
            </div>

            {/* Total Spent Today */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
                  <TrendingDown className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Spent Today</p>
                  <p className="text-2xl font-bold text-red-700 dark:text-red-300">{formatCurrency(todaySpent)}</p>
                </div>
              </div>
            </div>

            {/* Remaining Balance */}
            <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 ${todayRemaining < 0 ? 'ring-2 ring-orange-200 dark:ring-orange-800' : ''}`}>
              <div className="flex items-center space-x-3">
                <div className={`p-3 rounded-lg ${todayRemaining >= 0 ? 'bg-blue-100 dark:bg-blue-900' : 'bg-orange-100 dark:bg-orange-900'}`}>
                  <TrendingUp className={`w-6 h-6 ${todayRemaining >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-orange-600 dark:text-orange-400'}`} />
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${todayRemaining >= 0 ? 'text-gray-500 dark:text-gray-400' : 'text-orange-600 dark:text-orange-400'}`}>
                    Remaining Balance
                  </p>
                  <p className={`text-2xl font-bold ${todayRemaining >= 0 ? 'text-blue-700 dark:text-blue-300' : 'text-orange-700 dark:text-orange-300'}`}>
                    {formatCurrency(Math.abs(todayRemaining))}
                  </p>
                  {todayRemaining < 0 && (
                    <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">Over budget</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Spending Categories */}
        <SpendingCategories />

        {/* Monthly Chart */}
        <MonthlyChart />
      </div>

      {/* Floating Add Button */}
      <button
        onClick={onAddEntry}
        className="fixed bottom-24 right-4 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
        aria-label="Add Entry"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
};