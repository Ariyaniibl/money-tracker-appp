import React from 'react';
import { 
  Utensils, 
  Bus, 
  ShoppingBag, 
  Film, 
  Heart, 
  Wallet, 
  Coffee, 
  Car,
  PartyPopper
} from 'lucide-react';
import type { Transaction } from '../contexts/TransactionContext';

interface TransactionItemProps {
  transaction: Transaction;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const getIcon = (iconName: string) => {
    const iconMap = {
      utensils: Utensils,
      bus: Bus,
      'shopping-bag': ShoppingBag,
      film: Film,
      heart: Heart,
      wallet: Wallet,
      coffee: Coffee,
      car: Car,
      'party-popper': PartyPopper,
    };
    
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Wallet;
    return <IconComponent className="w-5 h-5" />;
  };

  const getCategoryColor = (category: string, type: 'income' | 'expense') => {
    if (type === 'income') {
      return 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400';
    }
    
    const colorMap = {
      Food: 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400',
      Transport: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400',
      Shopping: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400',
      Entertainment: 'bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400',
      Health: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400',
    };
    
    return colorMap[category as keyof typeof colorMap] || 'bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400';
  };

  return (
    <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-lg ${getCategoryColor(transaction.category, transaction.type)}`}>
            {getIcon(transaction.icon)}
          </div>
          
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="font-medium text-gray-900 dark:text-white">{transaction.description}</h4>
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                {transaction.category}
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {new Date(transaction.date).toLocaleDateString('en-GB', { 
                day: 'numeric', 
                month: 'short',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <p className={`font-semibold text-lg ${
            transaction.type === 'income' 
              ? 'text-green-600 dark:text-green-400' 
              : 'text-red-600 dark:text-red-400'
          }`}>
            {transaction.type === 'income' ? '+' : '-'}৳{transaction.amount.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {transaction.type === 'income' ? 'Income' : 'Expense'}
          </p>
        </div>
      </div>
    </div>
  );
};