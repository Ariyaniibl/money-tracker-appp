import React, { useState } from 'react';
import { ArrowLeft, Wallet, Receipt, Calendar, Tag, FileText, Check } from 'lucide-react';
import { useTransactions } from '../contexts/TransactionContext';

interface AddEntryScreenProps {
  onBack: () => void;
}

export const AddEntryScreen: React.FC<AddEntryScreenProps> = ({ onBack }) => {
  const { addTransaction, setDailyStartingAmount, getTodayStartingAmount } = useTransactions();
  
  const [activeTab, setActiveTab] = useState<'money' | 'expense'>('money');
  const [startingAmount, setStartingAmount] = useState(getTodayStartingAmount().toString());
  const [expenseAmount, setExpenseAmount] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedCategory, setSelectedCategory] = useState('Food');
  const [description, setDescription] = useState('');

  const categories = [
    { name: 'Food', icon: '🍛', color: 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400' },
    { name: 'Transport', icon: '🚌', color: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' },
    { name: 'Shopping', icon: '🛍️', color: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400' },
    { name: 'Bills', icon: '💡', color: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400' },
    { name: 'Health', icon: '💊', color: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400' },
    { name: 'Entertainment', icon: '🎬', color: 'bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400' },
  ];

  const handleSaveStartingAmount = () => {
    const amount = parseFloat(startingAmount);
    if (amount > 0) {
      setDailyStartingAmount(selectedDate, amount);
      onBack();
    }
  };

  const handleSaveExpense = () => {
    const amount = parseFloat(expenseAmount);
    if (amount > 0 && selectedCategory && description.trim()) {
      const categoryData = categories.find(c => c.name === selectedCategory);
      addTransaction({
        date: selectedDate,
        category: selectedCategory,
        amount,
        description: description.trim(),
        type: 'expense',
        icon: categoryData?.name.toLowerCase() || 'wallet'
      });
      
      // Reset form
      setExpenseAmount('');
      setDescription('');
      onBack();
    }
  };

  const selectedCategoryData = categories.find(c => c.name === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-4 py-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Add Entry</h1>
        </div>
      </div>

      <div className="px-4 py-6">
        {/* Tab Selector */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-1 mb-6">
          <div className="grid grid-cols-2 gap-1">
            <button
              onClick={() => setActiveTab('money')}
              className={`flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all duration-200 ${
                activeTab === 'money'
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <Wallet className="w-5 h-5" />
              <span className="font-medium">Add Money</span>
            </button>
            <button
              onClick={() => setActiveTab('expense')}
              className={`flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all duration-200 ${
                activeTab === 'expense'
                  ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <Receipt className="w-5 h-5" />
              <span className="font-medium">Add Expense</span>
            </button>
          </div>
        </div>

        {/* Add Money Tab */}
        {activeTab === 'money' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                How much money did you start with today?
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Starting Amount (৳)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 text-lg">৳</span>
                    <input
                      type="number"
                      value={startingAmount}
                      onChange={(e) => setStartingAmount(e.target.value)}
                      placeholder="2000"
                      className="w-full pl-8 pr-4 py-3 text-lg border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleSaveStartingAmount}
              disabled={!startingAmount || parseFloat(startingAmount) <= 0}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Check className="w-5 h-5" />
              <span>Save Starting Amount</span>
            </button>
          </div>
        )}

        {/* Add Expense Tab */}
        {activeTab === 'expense' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 space-y-6">
              {/* Amount Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Amount Spent (৳)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 text-lg">৳</span>
                  <input
                    type="number"
                    value={expenseAmount}
                    onChange={(e) => setExpenseAmount(e.target.value)}
                    placeholder="120"
                    className="w-full pl-8 pr-4 py-3 text-lg border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Date Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Category Selector */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Category
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => setSelectedCategory(category.name)}
                      className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                        selectedCategory === category.name
                          ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                          : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <span className="text-2xl">{category.icon}</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {category.name}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Description Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g., Lunch at Kacchi Bhai"
                    rows={3}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Preview Block */}
            {expenseAmount && selectedCategory && description && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Preview</h3>
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${selectedCategoryData?.color}`}>
                    <span className="text-lg">{selectedCategoryData?.icon}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">{description}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{selectedCategory}</p>
                  </div>
                  <p className="text-lg font-bold text-red-600 dark:text-red-400">
                    ৳{parseFloat(expenseAmount).toLocaleString()}
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={handleSaveExpense}
              disabled={!expenseAmount || parseFloat(expenseAmount) <= 0 || !description.trim()}
              className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Check className="w-5 h-5" />
              <span>Save Expense</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};