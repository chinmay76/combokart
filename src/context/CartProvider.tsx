
"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Product, CartItem, PaymentMethod } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD, COD_CHARGE } from '@/lib/constants';


interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  totalPrice: number;
  deliveryFee: number;
  codCharge: number;
  grandTotal: number;
  paymentMethod: PaymentMethod;
  setPaymentMethod: (method: PaymentMethod) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('cartItems');
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error("Could not parse cart items from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    } catch (error) {
      console.error("Could not save cart items to localStorage", error);
    }
  }, [cartItems]);

  const addToCart = (product: Product, quantity = 1) => {
    setCartItems(prevItems => {
      // For non-custom products, we stack them
      if (!product.isCustom) {
        const existingItem = prevItems.find(item => item.product.id === product.id && !item.product.isCustom);
        if (existingItem) {
          return prevItems.map(item =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
      }
      // For custom products, or new non-custom products, we add them as a new line item
      return [...prevItems, { product, quantity }];
    });

    toast({
      title: "Added to cart! 🛒",
      description: `${product.name} is now in your shopping cart.`,
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.product.id !== productId));
    toast({
        title: "Item removed",
        description: "The item has been removed from your cart.",
        variant: "destructive"
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
    setPaymentMethod('upi');
  };

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const totalPrice = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);

  const deliveryFee = totalPrice > 0 && totalPrice < FREE_DELIVERY_THRESHOLD ? DELIVERY_FEE : 0;
  const codCharge = paymentMethod === 'cod' && cartItems.length > 0 ? COD_CHARGE : 0;
  const grandTotal = totalPrice + deliveryFee + codCharge;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        totalPrice,
        deliveryFee,
        codCharge,
        grandTotal,
        paymentMethod,
        setPaymentMethod
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
