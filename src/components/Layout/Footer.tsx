import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-gold rounded-lg flex items-center justify-center">
                <span className="text-gold-foreground font-bold text-lg">G</span>
              </div>
              <span className="text-xl font-semibold heading-luxury">Gentleman&apos;s</span>
            </div>
            <p className="text-sm text-primary-foreground/80 text-luxury">
              חנות היוקרה המובילה לגברים בישראל. מציעים מגוון רחב של חליפות, שעונים ובשמים יוקרתיים.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold heading-luxury">{t('nav.catalog')}</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/catalog?category=suits" className="text-sm text-primary-foreground/80 hover:text-gold transition-colors">
                {t('nav.suits')}
              </Link>
              <Link to="/catalog?category=watches" className="text-sm text-primary-foreground/80 hover:text-gold transition-colors">
                {t('nav.watches')}
              </Link>
              <Link to="/catalog?category=perfumes" className="text-sm text-primary-foreground/80 hover:text-gold transition-colors">
                {t('nav.perfumes')}
              </Link>
              <Link to="/catalog" className="text-sm text-primary-foreground/80 hover:text-gold transition-colors">
                כל המוצרים
              </Link>
            </nav>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold heading-luxury">שירות לקוחות</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/about" className="text-sm text-primary-foreground/80 hover:text-gold transition-colors">
                {t('footer.about')}
              </Link>
              <Link to="/contact" className="text-sm text-primary-foreground/80 hover:text-gold transition-colors">
                {t('footer.contact')}
              </Link>
              <Link to="/shipping" className="text-sm text-primary-foreground/80 hover:text-gold transition-colors">
                מדיניות משלוחים
              </Link>
              <Link to="/returns" className="text-sm text-primary-foreground/80 hover:text-gold transition-colors">
                החזרות והחלפות
              </Link>
              <Link to="/size-guide" className="text-sm text-primary-foreground/80 hover:text-gold transition-colors">
                מדריך מידות
              </Link>
            </nav>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold heading-luxury">{t('footer.contact')}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4" />
                <span>{t('contact.phone_number')}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4" />
                <span>{t('contact.email_address')}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4" />
                <span>{t('contact.address_details')}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium">{t('footer.newsletter')}</h4>
              <div className="flex space-x-2">
                <Input 
                  type="email" 
                  placeholder="כתובת אימייל"
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
                />
                <Button variant="secondary" size="sm">
                  הרשמה
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/20" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap gap-4 text-xs text-primary-foreground/60">
            <Link to="/privacy" className="hover:text-gold transition-colors">
              {t('footer.privacy')}
            </Link>
            <Link to="/terms" className="hover:text-gold transition-colors">
              {t('footer.terms')}
            </Link>
            <Link to="/cookies" className="hover:text-gold transition-colors">
              מדיניות עוגיות
            </Link>
          </div>
          <p className="text-xs text-primary-foreground/60">
            © 2025 Gentleman&apos;s Store. تصميم حسن التميمي. {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;