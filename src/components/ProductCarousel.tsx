import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProductCarousel = () => {
  const navigate = useNavigate();
  const { items: products } = useSelector((state: RootState) => state.products);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Get featured products or first 6 products
  const carouselProducts = products.slice(0, 6);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === carouselProducts.length - 1 ? 0 : prevIndex + 1
    );
  }, [carouselProducts.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? carouselProducts.length - 1 : prevIndex - 1
    );
  }, [carouselProducts.length]);

  // Auto-rotate every 3 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  if (carouselProducts.length === 0) return null;

  const currentProduct = carouselProducts[currentIndex];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('he-IL', {
      style: 'currency',
      currency: 'ILS',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto h-80 rounded-xl overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5 shadow-luxury">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={currentProduct.images[0]}
          alt={currentProduct.titleHe}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm"
        onClick={nextSlide}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Product Info */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {currentProduct.isSale && (
                <Badge className="bg-red-500 text-white">מבצע</Badge>
              )}
              {currentProduct.isNew && (
                <Badge className="bg-gold text-gold-foreground">חדש</Badge>
              )}
            </div>
            <h3 className="text-xl font-bold heading-luxury">
              {currentProduct.titleHe}
            </h3>
            <p className="text-lg font-semibold price-display">
              {formatPrice(currentProduct.priceILS)}
            </p>
          </div>
          
          <Button
            variant="secondary"
            onClick={() => navigate(`/product/${currentProduct.id}`)}
            className="shadow-luxury"
          >
            צפה במוצר
          </Button>
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {carouselProducts.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-white w-6' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductCarousel;