import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { addToCart } from '@/store/slices/cartSlice';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, ShoppingCart, Heart, Share2, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { toast } = useToast();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  
  const { items: products } = useSelector((state: RootState) => state.products);
  const product = products.find(p => p.id === id);

  useEffect(() => {
    if (!product) {
      navigate('/catalog');
    }
  }, [product, navigate]);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-muted-foreground">מוצר לא נמצא</p>
          <Button 
            variant="outline" 
            onClick={() => navigate('/catalog')}
            className="mt-4"
          >
            חזרה לקטלוג
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart({
        productId: product.id,
        title: i18n.language === 'he' ? product.titleHe : product.title,
        priceILS: product.priceILS,
        image: product.images[0],
        category: product.category
      }));
    }
    
    toast({
      title: "הוספה לעגלה",
      description: `${quantity} ${i18n.language === 'he' ? product.titleHe : product.title} נוסף לעגלה`,
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('he-IL', {
      style: 'currency',
      currency: 'ILS',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getCategoryName = (category: string) => {
    const categories: Record<string, string> = {
      suits: 'חליפות',
      watches: 'שעונים',
      perfumes: 'בשמים'
    };
    return categories[category] || category;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/catalog')}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          חזרה לקטלוג
        </Button>
        
        <nav className="text-sm text-muted-foreground">
          <span onClick={() => navigate('/')} className="cursor-pointer hover:text-primary">בית</span>
          {' / '}
          <span onClick={() => navigate('/catalog')} className="cursor-pointer hover:text-primary">קטלוג</span>
          {' / '}
          <span onClick={() => navigate(`/catalog?category=${product.category}`)} className="cursor-pointer hover:text-primary">
            {getCategoryName(product.category)}
          </span>
          {' / '}
          <span className="text-foreground">
            {i18n.language === 'he' ? product.titleHe : product.title}
          </span>
        </nav>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            <img 
              src={product.images[selectedImage]} 
              alt={i18n.language === 'he' ? product.titleHe : product.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Image Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <div
                  key={index}
                  className={`flex-shrink-0 w-20 h-20 bg-muted rounded cursor-pointer border-2 overflow-hidden ${
                    selectedImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img 
                    src={image} 
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {product.isSale && <Badge variant="secondary">מבצע</Badge>}
              {product.isNew && <Badge className="bg-gold text-gold-foreground">חדש</Badge>}
              <Badge variant="outline">{getCategoryName(product.category)}</Badge>
            </div>
            
            <h1 className="text-3xl font-bold heading-luxury mb-4">
              {i18n.language === 'he' ? product.titleHe : product.title}
            </h1>
            
            {product.brand && (
              <p className="text-lg text-muted-foreground mb-4">מותג: {product.brand}</p>
            )}
            
            <div className="flex items-center gap-4 mb-4">
              <span className="text-3xl font-bold price-display">
                {formatPrice(product.priceILS)}
              </span>
              {product.originalPriceILS && (
                <span className="text-xl text-muted-foreground line-through">
                  {formatPrice(product.originalPriceILS)}
                </span>
              )}
            </div>
            
            {product.rating && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4 w-4 ${i < product.rating! ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviewsCount || 0} ביקורות)
                </span>
              </div>
            )}
          </div>

          <Separator />

          {/* Description */}
          <div>
            <h3 className="font-semibold mb-2">תיאור המוצר</h3>
            <p className="text-muted-foreground">
              {i18n.language === 'he' ? product.descriptionHe : product.description}
            </p>
          </div>

          {/* Features */}
          {product.features && product.features.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">מאפיינים</h3>
              <ul className="space-y-1">
                {product.features.map((feature, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1 h-1 bg-primary rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Product Details */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">מק"ט:</span>
                  <span className="font-medium ml-2">{product.sku}</span>
                </div>
                
                {product.material && (
                  <div>
                    <span className="text-muted-foreground">חומר:</span>
                    <span className="font-medium ml-2">{product.material}</span>
                  </div>
                )}
                
                <div>
                  <span className="text-muted-foreground">זמינות:</span>
                  <span className={`font-medium ml-2 ${product.inStock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.inStock > 0 ? `במלאי (${product.inStock})` : 'אזל מהמלאי'}
                  </span>
                </div>
                
                <div>
                  <span className="text-muted-foreground">קטגוריה:</span>
                  <span className="font-medium ml-2">{getCategoryName(product.category)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Add to Cart Section */}
          <div className="space-y-4">
            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <label className="font-medium">כמות:</label>
              <div className="flex items-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <span className="mx-4 font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.min(product.inStock, quantity + 1))}
                  disabled={quantity >= product.inStock}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button 
                className="flex-1"
                size="lg"
                onClick={handleAddToCart}
                disabled={product.inStock === 0}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {product.inStock > 0 ? 'הוסף לעגלה' : 'אזל מהמלאי'}
              </Button>
              
              <Button variant="outline" size="lg">
                <Heart className="h-5 w-5" />
              </Button>
              
              <Button variant="outline" size="lg">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;