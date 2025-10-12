import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Course } from '@shared/schema';

export interface User {
  id: string;
  name: string;
  email: string;
  contactNumber?: string;
  role?: string;
  countryCode?: string;
}

export interface CartItem {
  course: Course;
  addedAt: string;
}

interface CartContextType {
  cartCount: number;
  cartItems: CartItem[];
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  logout: () => void;
  updateUserProfile: (updates: Partial<User>) => void;
  addToCart: (course: Course) => boolean;
  removeFromCart: (courseId: string) => void;
  isInCart: (courseId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUserInternal] = useState<User | null>(() => {
    const stored = localStorage.getItem('currentUser');
    return stored ? JSON.parse(stored) : null;
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      const user = JSON.parse(stored);
      const userCartKey = `cartItems:${user.id}`;
      const cartStored = localStorage.getItem(userCartKey);
      return cartStored ? JSON.parse(cartStored) : [];
    }
    return [];
  });

  const cartCount = cartItems.length;

  const setCurrentUser = (user: User | null) => {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      const userCartKey = `cartItems:${user.id}`;
      const stored = localStorage.getItem(userCartKey);
      setCartItems(stored ? JSON.parse(stored) : []);
    } else {
      localStorage.removeItem('currentUser');
      setCartItems([]);
    }
    setCurrentUserInternal(user);
  };

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser) {
      const userCartKey = `cartItems:${currentUser.id}`;
      localStorage.setItem(userCartKey, JSON.stringify(cartItems));
    }
  }, [cartItems, currentUser]);

  const addToCart = (course: Course): boolean => {
    if (!currentUser) {
      return false;
    }
    
    const alreadyInCart = cartItems.some(item => item.course.id === course.id);
    if (alreadyInCart) {
      return false;
    }
    
    const newItem: CartItem = {
      course,
      addedAt: new Date().toISOString(),
    };
    
    setCartItems(prev => [...prev, newItem]);
    return true;
  };

  const removeFromCart = (courseId: string) => {
    if (!currentUser) {
      return;
    }
    setCartItems(prev => prev.filter(item => item.course.id !== courseId));
  };

  const isInCart = (courseId: string): boolean => {
    if (!currentUser) {
      return false;
    }
    return cartItems.some(item => item.course.id === courseId);
  };

  const logout = () => {
    if (currentUser) {
      const userCartKey = `cartItems:${currentUser.id}`;
      localStorage.removeItem(userCartKey);
    }
    setCurrentUser(null);
    setCartItems([]);
    localStorage.removeItem('currentUser');
  };

  const updateUserProfile = (updates: Partial<User>) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, ...updates };
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setCurrentUserInternal(updatedUser);
    }
  };

  return (
    <CartContext.Provider value={{ 
      cartCount, 
      cartItems,
      currentUser, 
      setCurrentUser, 
      logout, 
      updateUserProfile,
      addToCart,
      removeFromCart,
      isInCart 
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
