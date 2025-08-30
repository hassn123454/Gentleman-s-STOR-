import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem } from './cartSlice';

export interface OrderItem {
  productId: string;
  title: string;
  priceILS: number;
  qty: number;
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotalILS: number;
  shippingILS: number;
  totalILS: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  shippingAddress: {
    firstName: string;
    lastName: string;
    street: string;
    city: string;
    zipCode: string;
    country: string;
    phone: string;
  };
  paymentMethod: 'credit_card' | 'paypal' | 'bank_transfer';
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface OrdersState {
  orders: Order[];
  currentOrder: Order | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: OrdersState = {
  orders: [],
  currentOrder: null,
  isLoading: false,
  error: null,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders: (state, action: PayloadAction<Order[]>) => {
      state.orders = action.payload;
    },
    
    addOrder: (state, action: PayloadAction<Order>) => {
      state.orders.unshift(action.payload);
      state.currentOrder = action.payload;
    },
    
    updateOrderStatus: (state, action: PayloadAction<{ orderId: string; status: Order['status'] }>) => {
      const order = state.orders.find(o => o.id === action.payload.orderId);
      if (order) {
        order.status = action.payload.status;
        order.updatedAt = new Date().toISOString();
      }
    },
    
    setCurrentOrder: (state, action: PayloadAction<Order | null>) => {
      state.currentOrder = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    createOrderFromCart: (state, action: PayloadAction<{
      cartItems: CartItem[];
      subtotalILS: number;
      shippingILS: number;
      totalILS: number;
      shippingAddress: Order['shippingAddress'];
      paymentMethod: Order['paymentMethod'];
      userId: string;
    }>) => {
      const { cartItems, subtotalILS, shippingILS, totalILS, shippingAddress, paymentMethod, userId } = action.payload;
      
      const newOrder: Order = {
        id: `order_${Date.now()}`,
        userId,
        items: cartItems.map(item => ({
          productId: item.productId,
          title: item.title,
          priceILS: item.priceILS,
          qty: item.qty,
          image: item.image,
        })),
        subtotalILS,
        shippingILS,
        totalILS,
        status: 'pending',
        paymentStatus: 'pending',
        shippingAddress,
        paymentMethod,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      state.orders.unshift(newOrder);
      state.currentOrder = newOrder;
    },
  },
});

export const {
  setOrders,
  addOrder,
  updateOrderStatus,
  setCurrentOrder,
  setLoading,
  setError,
  createOrderFromCart,
} = ordersSlice.actions;

export default ordersSlice.reducer;