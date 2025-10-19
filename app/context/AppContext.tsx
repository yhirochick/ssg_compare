'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  cart: number[];
  addToCart: (id: number) => void;
  removeFromCart: (id: number) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [cart, setCart] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const addToCart = (id: number) => {
    setCart(prev => [...prev, id]);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(itemId => itemId !== id));
  };

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      cart,
      addToCart,
      removeFromCart,
      searchQuery,
      setSearchQuery
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
