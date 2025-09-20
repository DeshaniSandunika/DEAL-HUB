import { CartItem, Order } from '../types';

const CART_STORAGE_KEY = 'ecommerce_cart';
const ORDERS_STORAGE_KEY = 'ecommerce_orders';

export const saveCartToStorage = (cartItems: CartItem[]): void => {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
};

export const loadCartFromStorage = (): CartItem[] => {
  const stored = localStorage.getItem(CART_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveOrderToStorage = (order: Order): void => {
  const existingOrders = loadOrdersFromStorage();
  existingOrders.push(order);
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(existingOrders));
};

export const loadOrdersFromStorage = (): Order[] => {
  const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const clearCart = (): void => {
  localStorage.removeItem(CART_STORAGE_KEY);
};