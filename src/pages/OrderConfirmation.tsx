import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Package, ArrowLeft } from 'lucide-react';

const OrderConfirmation = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h1 className="text-3xl font-bold heading-luxury mb-2">
                הזמנה הושלמה בהצלחה!
              </h1>
              <p className="text-muted-foreground">
                תודה שבחרת בנו. הזמנתך התקבלה ותעובד בקרוב.
              </p>
            </div>

            <div className="bg-muted p-6 rounded-lg mb-6">
              <h3 className="font-semibold mb-2">פרטי ההזמנה</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>מספר הזמנה: #{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                <p>תאריך: {new Date().toLocaleDateString('he-IL')}</p>
                <p>סטטוס: בעיבוד</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Package className="h-5 w-5 text-primary" />
                <span>תקבל אישור דוא"ל עם פרטי המשלוח</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>זמן משלוח משוער: 2-3 ימי עסקים</span>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <Button 
                className="w-full"
                onClick={() => navigate('/catalog')}
              >
                המשך קנייה
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => navigate('/')}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                חזרה לעמוד הבית
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OrderConfirmation;