import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import Header from './Header';
import Footer from './Footer';
import Cart from '@/components/Cart/Cart';
import { loadCartFromStorage } from '@/store/slices/cartSlice';
import { loadUserFromStorage } from '@/store/slices/authSlice';
import { setProducts } from '@/store/slices/productsSlice';
import { mockProducts } from '@/data/mockProducts';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const dispatch = useDispatch();

  useEffect(() => {
    // טען נתונים מ-localStorage בעת טעינת האפליקציה
    dispatch(loadCartFromStorage());
    dispatch(loadUserFromStorage());
    dispatch(setProducts(mockProducts));

    // הגדר כיוון RTL לעברית וערבית
    const language = localStorage.getItem('language') || 'he';
    document.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-subtle">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <Cart />
    </div>
  );
};

export default Layout;