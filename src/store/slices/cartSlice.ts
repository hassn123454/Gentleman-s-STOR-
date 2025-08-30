import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  productId: string;
  title: string;
  priceILS: number;
  qty: number;
  image: string;
  category: 'suits' | 'watches' | 'perfumes';
}

interface CartState {
  items: CartItem[];
  subtotalILS: number;
  shippingILS: number;
  totalILS: number;
  isOpen: boolean;
}

const initialState: CartState = {
  items: [],
  subtotalILS: 0,
  shippingILS: 30, // משלוח קבוע 30 ש"ח
  totalILS: 0,
  isOpen: false,
};

// חישוב סכומים
const calculateTotals = (items: CartItem[]) => {
  const subtotal = items.reduce((sum, item) => sum + (item.priceILS * item.qty), 0);
  const shipping = subtotal > 500 ? 0 : 30; // משלוח חינם מעל 500 ש"ח
  return {
    subtotalILS: subtotal,
    shippingILS: shipping,
    totalILS: subtotal + shipping,
  };
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Omit<CartItem, 'qty'>>) => {
      const existingItem = state.items.find(item => item.productId === action.payload.productId);
      
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
      
      const totals = calculateTotals(state.items);
      Object.assign(state, totals);
      
      // שמירה ב-localStorage
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    
    updateQuantity: (state, action: PayloadAction<{ productId: string; qty: number }>) => {
      const item = state.items.find(item => item.productId === action.payload.productId);
      
      if (item) {
        if (action.payload.qty <= 0) {
          state.items = state.items.filter(item => item.productId !== action.payload.productId);
        } else {
          item.qty = action.payload.qty;
        }
        
        const totals = calculateTotals(state.items);
        Object.assign(state, totals);
        
        localStorage.setItem('cart', JSON.stringify(state.items));
      }
    },
    
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.productId !== action.payload);
      
      const totals = calculateTotals(state.items);
      Object.assign(state, totals);
      
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    
    clearCart: (state) => {
      state.items = [];
      state.subtotalILS = 0;
      state.shippingILS = 30;
      state.totalILS = 0;
      localStorage.removeItem('cart');
    },
    
    loadCartFromStorage: (state) => {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        state.items = JSON.parse(savedCart);
        const totals = calculateTotals(state.items);
        Object.assign(state, totals);
      }
    },
    
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
    
    openCart: (state) => {
      state.isOpen = true;
    },
    
    closeCart: (state) => {
      state.isOpen = false;
    },
  },
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  loadCartFromStorage,
  toggleCart,
  openCart,
  closeCart,
} = cartSlice.actions;

export default cartSlice.reducer;