import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MapPin, Phone, Mail, Clock, Users, Award, Truck, Shield, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const stats = [
    { icon: Users, value: '10,000+', label: 'לקוחות מרוצים' },
    { icon: Award, value: '15+', label: 'שנות ניסיון' },
    { icon: Truck, value: '500+', label: 'משלוחים בחודש' },
    { icon: Heart, value: '99%', label: 'שביעות רצון' },
  ];

  const values = [
    {
      icon: Shield,
      title: 'איכות מובטחת',
      description: 'כל המוצרים שלנו עוברים בדיקת איכות קפדנית ומגיעים עם אחריות מלאה'
    },
    {
      icon: Truck,
      title: 'משלוח מהיר',
      description: 'משלוח עד הבית תוך 2-3 ימי עסקים, עם אפשרות למשלוח מהיר תוך 24 שעות'
    },
    {
      icon: Heart,
      title: 'שירות אישי',
      description: 'צוות מקצועי שיעזור לכם למצוא את המוצר המושלם עבורכם'
    },
    {
      icon: Award,
      title: 'מותגים מובילים',
      description: 'אנחנו עובדים רק עם המותגים הטובים והמוכרים ביותר בעולם'
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold heading-luxury mb-4">אודותינו</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          אנחנו מתמחים בספקת מוצרי יוקרה לגברים - חליפות מותאמות אישית, שעונים מיוחדים ובשמים איכותיים
        </p>
      </div>

      {/* Hero Story */}
      <Card className="mb-12">
        <CardContent className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold heading-luxury mb-4">הסיפור שלנו</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  החלומות שלנו התחילו לפני 15 שנה, כשהבנו שגברים מחפשים מקום אחד שיספק להם את כל מה שהם צריכים 
                  כדי להראות ולהרגיש הכי טוב.
                </p>
                <p>
                  מאז התחלנו כחנות קטנה בתל אביב, וכיום אנחנו משרתים אלפי לקוחות ברחבי הארץ. המומחיות שלנו 
                  בחליפות מותאמות אישית, שעונים יוקרתיים ובשמים מיוחדים הפכה אותנו לכתובת המובילה לגברים.
                </p>
                <p>
                  כל מוצר שאנחנו מציעים נבחר בקפידה רבה, תוך הקפדה על איכות, עיצוב ואופנה מתקדמת. אנחנו מאמינים 
                  שכל גבר ראוי להרגיש מיוחד ובטוח בעצמו.
                </p>
              </div>
            </div>
            <div className="aspect-square bg-gradient-elegant rounded-lg flex items-center justify-center">
              <div className="text-center text-primary-foreground">
                <Award className="h-16 w-16 mx-auto mb-4" />
                <h3 className="text-2xl font-bold">15 שנות מצוינות</h3>
                <p>באיכות ובשירות</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <CardContent className="p-6">
              <stat.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Values */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold heading-luxury text-center mb-8">הערכים שלנו</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Categories */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="text-center">המומחיות שלנו</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="aspect-square bg-muted rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">🤵</span>
              </div>
              <h3 className="font-semibold mb-2">חליפות מותאמות</h3>
              <p className="text-sm text-muted-foreground">
                חליפות איכותיות ממותגים מובילים עם שירות התאמה אישית
              </p>
            </div>
            
            <div className="text-center">
              <div className="aspect-square bg-muted rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">⌚</span>
              </div>
              <h3 className="font-semibold mb-2">שעונים יוקרתיים</h3>
              <p className="text-sm text-muted-foreground">
                קולקציה מיוחדת של שעונים מהמותגים הטובים בעולם
              </p>
            </div>
            
            <div className="text-center">
              <div className="aspect-square bg-muted rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">🥃</span>
              </div>
              <h3 className="font-semibold mb-2">בשמים איכותיים</h3>
              <p className="text-sm text-muted-foreground">
                בשמים מיוחדים ואיכותיים המתאימים לכל אירוע
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Team */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="text-center">הצוות שלנו</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'דוד כהן', role: 'מנכ"ל ומייסד', experience: '15 שנות ניסיון' },
              { name: 'מיכל לוי', role: 'מנהלת מכירות', experience: '10 שנות ניסיון' },
              { name: 'יוסי אברהם', role: 'מומחה התאמות', experience: '12 שנות ניסיון' },
            ].map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-24 h-24 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-muted-foreground" />
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-primary">{member.role}</p>
                <p className="text-xs text-muted-foreground">{member.experience}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Contact Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center">בואו נכיר</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <MapPin className="h-6 w-6 mx-auto mb-2 text-primary" />
              <h4 className="font-medium">כתובת</h4>
              <p className="text-sm text-muted-foreground">
                רחוב הרצל 123<br />
                תל אביב, ישראל
              </p>
            </div>
            
            <div className="text-center">
              <Phone className="h-6 w-6 mx-auto mb-2 text-primary" />
              <h4 className="font-medium">טלפון</h4>
              <p className="text-sm text-muted-foreground">
                03-1234567<br />
                050-1234567
              </p>
            </div>
            
            <div className="text-center">
              <Clock className="h-6 w-6 mx-auto mb-2 text-primary" />
              <h4 className="font-medium">שעות פתיחה</h4>
              <p className="text-sm text-muted-foreground">
                א'-ה': 9:00-19:00<br />
                ו': 9:00-14:00
              </p>
            </div>
          </div>
          
          <div className="text-center">
            <Button onClick={() => navigate('/contact')}>
              צור קשר
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default About;