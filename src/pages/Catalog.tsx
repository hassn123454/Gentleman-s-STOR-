import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { RootState } from '@/store';
import { setFilters, setSearchQuery } from '@/store/slices/productsSlice';
import { addToCart } from '@/store/slices/cartSlice';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Search, Filter, ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Catalog = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { toast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const { filteredItems, filters, searchQuery, isLoading } = useSelector(
    (state: RootState) => state.products
  );

  // Initialize filters from URL params
  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      dispatch(setFilters({ category }));
    }
  }, [searchParams, dispatch]);

  const handleSearch = (query: string) => {
    dispatch(setSearchQuery(query));
  };

  const handleCategoryFilter = (category: string) => {
    dispatch(setFilters({ category: category === 'all' ? null : category }));
    if (category === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  const handlePriceRangeFilter = (priceRange: [number, number]) => {
    dispatch(setFilters({ priceRange }));
  };

  const handleSortChange = (sortBy: any) => {
    dispatch(setFilters({ sortBy }));
  };

  const handleAddToCart = (product: any) => {
    dispatch(addToCart({
      productId: product.id,
      title: i18n.language === 'he' ? product.titleHe : product.title,
      priceILS: product.priceILS,
      image: product.images[0],
      category: product.category
    }));
    
    toast({
      title: "הוספה לעגלה",
      description: `${i18n.language === 'he' ? product.titleHe : product.title} נוסף לעגלה`,
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('he-IL', {
      style: 'currency',
      currency: 'ILS',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold heading-luxury mb-4">
          {t('catalog.title') || 'קטלוג מוצרים'}
        </h1>
        
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder={t('catalog.search_placeholder') || 'חפש מוצרים...'}
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="h-5 w-5" />
                <h3 className="font-semibold">סינון</h3>
              </div>
              
              {/* Category Filter */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">קטגוריה</label>
                  <Select value={filters.category || 'all'} onValueChange={handleCategoryFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">כל הקטגוריות</SelectItem>
                      <SelectItem value="suits">חליפות</SelectItem>
                      <SelectItem value="watches">שעונים</SelectItem>
                      <SelectItem value="perfumes">בשמים</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium mb-2 block">טווח מחירים</label>
                  <div className="px-2">
                    <Slider
                      defaultValue={[0, 5000]}
                      max={5000}
                      step={100}
                      className="mb-2"
                      onValueChange={(value) => handlePriceRangeFilter(value as [number, number])}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>₪0</span>
                      <span>₪5,000</span>
                    </div>
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <label className="text-sm font-medium mb-2 block">מיון</label>
                  <Select value={filters.sortBy} onValueChange={handleSortChange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">החדשים ביותר</SelectItem>
                      <SelectItem value="price-low">מחיר נמוך לגבוה</SelectItem>
                      <SelectItem value="price-high">מחיר גבוה לנמוך</SelectItem>
                      <SelectItem value="name">שם המוצר</SelectItem>
                      <SelectItem value="rating">דירוג</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-4">
                    <div className="aspect-square bg-muted rounded-lg mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-muted rounded"></div>
                      <div className="h-4 bg-muted rounded w-1/2"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">לא נמצאו מוצרים התואמים לחיפוש</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-6">
                <p className="text-sm text-muted-foreground">
                  נמצאו {filteredItems.length} מוצרים
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((product) => (
                  <Card 
                    key={product.id} 
                    className="cursor-pointer transition-luxury hover:shadow-card group"
                  >
                    <CardContent className="p-4">
                      <div 
                        className="aspect-square bg-muted rounded-lg mb-4 overflow-hidden"
                        onClick={() => navigate(`/product/${product.id}`)}
                      >
                        <img 
                          src={product.images[0]} 
                          alt={i18n.language === 'he' ? product.titleHe : product.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      
                      <div className="space-y-3">
                        <h3 
                          className="font-medium text-sm line-clamp-2 cursor-pointer hover:text-primary"
                          onClick={() => navigate(`/product/${product.id}`)}
                        >
                          {i18n.language === 'he' ? product.titleHe : product.title}
                        </h3>
                        
                        <div className="flex items-center gap-2">
                          <span className="font-semibold price-display">
                            {formatPrice(product.priceILS)}
                          </span>
                          {product.originalPriceILS && (
                            <span className="text-sm text-muted-foreground line-through">
                              {formatPrice(product.originalPriceILS)}
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {product.isSale && <Badge variant="secondary">מבצע</Badge>}
                          {product.isNew && <Badge className="bg-gold text-gold-foreground">חדש</Badge>}
                        </div>
                        
                        <Button 
                          className="w-full"
                          size="sm"
                          onClick={() => handleAddToCart(product)}
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          הוסף לעגלה
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Catalog;