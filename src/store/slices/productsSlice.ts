import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: string;
  title: string;
  titleHe: string;
  titleAr: string;
  sku: string;
  priceILS: number;
  originalPriceILS?: number;
  inStock: number;
  images: string[];
  description: string;
  descriptionHe: string;
  descriptionAr: string;
  category: 'suits' | 'watches' | 'perfumes';
  brand?: string;
  size?: string[];
  color?: string[];
  material?: string;
  features?: string[];
  createdAt: string;
  isNew?: boolean;
  isSale?: boolean;
  rating?: number;
  reviewsCount?: number;
}

interface ProductsState {
  items: Product[];
  featuredProducts: Product[];
  filteredItems: Product[];
  isLoading: boolean;
  error: string | null;
  filters: {
    category: string | null;
    priceRange: [number, number] | null;
    brand: string | null;
    color: string | null;
    size: string | null;
    sortBy: 'newest' | 'price-low' | 'price-high' | 'rating' | 'name';
  };
  searchQuery: string;
}

const initialState: ProductsState = {
  items: [],
  featuredProducts: [],
  filteredItems: [],
  isLoading: false,
  error: null,
  filters: {
    category: null,
    priceRange: null,
    brand: null,
    color: null,
    size: null,
    sortBy: 'newest',
  },
  searchQuery: '',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
      state.filteredItems = action.payload;
      state.featuredProducts = action.payload.filter(p => p.isNew || p.isSale).slice(0, 8);
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    setFilters: (state, action: PayloadAction<Partial<ProductsState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
      applyFilters(state);
    },
    
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      applyFilters(state);
    },
    
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.searchQuery = '';
      state.filteredItems = state.items;
    },
  },
});

// פונקציה לחיל סינון
const applyFilters = (state: ProductsState) => {
  let filtered = [...state.items];
  
  // סינון לפי חיפוש
  if (state.searchQuery) {
    const query = state.searchQuery.toLowerCase();
    filtered = filtered.filter(product => 
      product.title.toLowerCase().includes(query) ||
      product.titleHe.includes(query) ||
      product.brand?.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  }
  
  // סינון לפי קטגוריה
  if (state.filters.category && state.filters.category !== 'all') {
    filtered = filtered.filter(product => product.category === state.filters.category);
  }
  
  // סינון לפי טווח מחירים
  if (state.filters.priceRange) {
    const [min, max] = state.filters.priceRange;
    filtered = filtered.filter(product => product.priceILS >= min && product.priceILS <= max);
  }
  
  // סינון לפי מותג
  if (state.filters.brand) {
    filtered = filtered.filter(product => product.brand === state.filters.brand);
  }
  
  // סינון לפי צבע
  if (state.filters.color) {
    filtered = filtered.filter(product => 
      product.color?.includes(state.filters.color!)
    );
  }
  
  // סינון לפי מידה
  if (state.filters.size) {
    filtered = filtered.filter(product => 
      product.size?.includes(state.filters.size!)
    );
  }
  
  // מיון
  switch (state.filters.sortBy) {
    case 'price-low':
      filtered.sort((a, b) => a.priceILS - b.priceILS);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.priceILS - a.priceILS);
      break;
    case 'rating':
      filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      break;
    case 'name':
      filtered.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'newest':
    default:
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
  }
  
  state.filteredItems = filtered;
};

export const {
  setProducts,
  setLoading,
  setError,
  setFilters,
  setSearchQuery,
  clearFilters,
} = productsSlice.actions;

export default productsSlice.reducer;