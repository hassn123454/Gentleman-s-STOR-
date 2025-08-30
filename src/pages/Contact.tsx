import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would normally send the form data to your backend
    toast({
      title: t('contact.success_title'),
      description: t('contact.success_description'),
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: t('contact.address'),
      details: [
        t('contact.address_details')
      ]
    },
    {
      icon: Phone,
      title: t('contact.phone'),
      details: [
        t('contact.phone_number'),
        t('contact.hours_info')
      ]
    },
    {
      icon: Mail,
      title: t('contact.email'),
      details: [
        t('contact.email_address')
      ]
    },
    {
      icon: Clock,
      title: t('contact.hours'),
      details: [
        t('contact.hours_info')
      ]
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold heading-luxury mb-4">{t('contact.title')}</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {t('contact.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                {t('contact.contact_info')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                    <info.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">{info.title}</h4>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-sm text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* FAQ Quick Links */}
          <Card>
            <CardHeader>
              <CardTitle>שאלות נפוצות</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <h4 className="font-medium text-sm">איך מזמינים התאמה אישית?</h4>
                <p className="text-xs text-muted-foreground">
                  ניתן להזמין התאמה אישית בטלפון או בביקור בחנות
                </p>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium text-sm">מה זמני המשלוח?</h4>
                <p className="text-xs text-muted-foreground">
                  משלוח רגיל: 2-3 ימי עסקים, משלוח מהיר: 24 שעות
                </p>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium text-sm">מדיניות החזרות?</h4>
                <p className="text-xs text-muted-foreground">
                  ניתן להחזיר מוצרים תוך 14 יום במצב מקורי
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>{t('contact.send_message')}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {t('contact.form_subtitle')}
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">{t('contact.full_name')} *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                      placeholder={t('contact.full_name')}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">{t('contact.email')} *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                      placeholder="example@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">{t('contact.phone')}</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="050-1234567"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="subject">{t('contact.subject')} *</Label>
                    <Select value={formData.subject} onValueChange={(value) => handleInputChange('subject', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="בחר נושא" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">שאלה כללית</SelectItem>
                        <SelectItem value="order">בעיה בהזמנה</SelectItem>
                        <SelectItem value="fitting">התאמה אישית</SelectItem>
                        <SelectItem value="return">החזרה/החלפה</SelectItem>
                        <SelectItem value="shipping">משלוח</SelectItem>
                        <SelectItem value="payment">בעיה בתשלום</SelectItem>
                        <SelectItem value="product">שאלות על מוצר</SelectItem>
                        <SelectItem value="other">אחר</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">{t('contact.message')} *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    required
                    placeholder={t('contact.message')}
                    rows={6}
                  />
                </div>

                <Button type="submit" className="w-full md:w-auto">
                  <Send className="h-4 w-4 mr-2" />
                  {t('contact.send_button')}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Map Placeholder */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>{t('contact.store_location')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MapPin className="h-12 w-12 mx-auto mb-2" />
                  <p>מפה תוצג כאן</p>
                  <p className="text-sm">{t('contact.address_details')}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-12">
        <Card>
          <CardContent className="p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold heading-luxury mb-4">{t('contact.help_title')}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t('contact.help_description')}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Contact;