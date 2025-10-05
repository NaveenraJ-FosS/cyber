import React, { createContext, useContext, useState } from 'react';

interface CartContextType {
  cartCount: number;
  setCartCount: (count: number) => void;
  currentUser: { id: string; name: string; email: string } | null;
  setCurrentUser: (user: { id: string; name: string; email: string } | null) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartCount, setCartCount] = useState(0);
  const [currentUser, setCurrentUser] = useState<{ id: string; name: string; email: string } | null>(null);

  return (
    <CartContext.Provider value={{ cartCount, setCartCount, currentUser, setCurrentUser }}>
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
