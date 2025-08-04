import React, { useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { AddEntryScreen } from './components/AddEntryScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { BottomNavigation } from './components/BottomNavigation';
import { TransactionProvider } from './contexts/TransactionContext';
import { ThemeProvider } from './contexts/ThemeContext';

type Screen = 'home' | 'add' | 'history';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onAddEntry={() => setCurrentScreen('add')} />;
      case 'add':
        return <AddEntryScreen onBack={() => setCurrentScreen('home')} />;
      case 'history':
        return <HistoryScreen />;
      default:
        return <HomeScreen onAddEntry={() => setCurrentScreen('add')} />;
    }
  };

  return (
    <ThemeProvider>
      <TransactionProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 pb-20">
          {renderScreen()}
          <BottomNavigation 
            currentScreen={currentScreen} 
            onScreenChange={setCurrentScreen} 
          />
        </div>
      </TransactionProvider>
    </ThemeProvider>
  );
}

export default App;