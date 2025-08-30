import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import ProductCarousel from '@/components/ProductCarousel';

const Index = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { featuredProducts } = useSelector((state: RootState) => state.products);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center bg-gradient-elegant text-primary-foreground">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold heading-luxury mb-6">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 text-luxury">
            {t('hero.subtitle')}
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => navigate('/catalog')}
            className="shadow-gold-glow"
          >
            {t('hero.cta')}
          </Button>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { key: 'suits', path: '/catalog?category=suits' },
            { key: 'watches', path: '/catalog?category=watches' },
            { key: 'perfumes', path: '/catalog?category=perfumes' }
          ].map((category) => (
            <Card key={category.key} className="cursor-pointer transition-luxury hover:shadow-luxury" onClick={() => navigate(category.path)}>
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-semibold heading-luxury mb-4">
                  {t(`categories.${category.key}.title`)}
                </h3>
                <p className="text-muted-foreground text-luxury">
                  {t(`categories.${category.key}.description`)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Product Carousel */}
      <section className="container mx-auto px-4">
        <ProductCarousel />
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="container mx-auto px-4">
          <h2 className="text-3xl font-bold heading-luxury text-center mb-12">
            מוצרים מובחרים
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((product) => (
              <Card key={product.id} className="cursor-pointer transition-luxury hover:shadow-card" onClick={() => navigate(`/product/${product.id}`)}>
                <CardContent className="p-4">
                  <div className="aspect-square bg-muted rounded-lg mb-4 overflow-hidden">
                    <img 
                      src={product.images[0]} 
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-medium text-sm line-clamp-2">{product.titleHe}</h3>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold price-display">₪{product.priceILS}</span>
                      {product.isSale && <Badge variant="secondary">מבצע</Badge>}
                      {product.isNew && <Badge className="bg-gold text-gold-foreground">חדש</Badge>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Index;
