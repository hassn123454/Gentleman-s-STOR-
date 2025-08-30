export interface Order {
  id: string;
  userId: string;
  orderNumber: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: Array<{
    productId: string;
    title: string;
    priceILS: number;
    qty: number;
    image: string;
  }>;
  subtotalILS: number;
  shippingILS: number;
  totalILS: number;
  shippingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    zipCode: string;
    country: string;
  };
  paymentMethod: string;
  createdAt: string;
  updatedAt: string;
}

export const mockOrders: Order[] = [
  {
    id: 'order-001',
    userId: 'user-001',
    orderNumber: 'ORD-001-2024',
    status: 'delivered',
    items: [
      {
        productId: 'suit-001',
        title: 'Premium Black Business Suit',
        priceILS: 2899,
        qty: 1,
        image: '/src/assets/products/suit-black-1.jpg'
      },
      {
        productId: 'watch-001',
        title: 'Luxury Gold Chronograph',
        priceILS: 8500,
        qty: 1,
        image: '/src/assets/products/watch-gold-1.jpg'
      }
    ],
    subtotalILS: 11399,
    shippingILS: 0,
    totalILS: 11399,
    shippingAddress: {
      firstName: 'David',
      lastName: 'Cohen',
      email: 'david.cohen@gmail.com',
      phone: '+972-52-111-2222',
      street: 'Ben Yehuda 45',
      city: 'Jerusalem',
      zipCode: '9414001',
      country: 'Israel'
    },
    paymentMethod: 'credit_card',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-20T14:45:00Z'
  },
  {
    id: 'order-002',
    userId: 'user-002',
    orderNumber: 'ORD-002-2024',
    status: 'shipped',
    items: [
      {
        productId: 'suit-002',
        title: 'Navy Blue Slim Fit Suit',
        priceILS: 2599,
        qty: 1,
        image: '/src/assets/products/suit-navy-1.jpg'
      }
    ],
    subtotalILS: 2599,
    shippingILS: 0,
    totalILS: 2599,
    shippingAddress: {
      firstName: 'Yoni',
      lastName: 'Levi',
      email: 'yoni.levi@outlook.com',
      phone: '+972-54-333-4444',
      street: 'Rothschild 12',
      city: 'Tel Aviv',
      zipCode: '6571892',
      country: 'Israel'
    },
    paymentMethod: 'paypal',
    createdAt: '2024-01-22T16:20:00Z',
    updatedAt: '2024-01-25T09:15:00Z'
  },
  {
    id: 'order-003',
    userId: 'user-003',
    orderNumber: 'ORD-003-2024',
    status: 'processing',
    items: [
      {
        productId: 'perfume-001',
        title: 'Midnight Elegance Cologne',
        priceILS: 450,
        qty: 2,
        image: '/src/assets/products/perfume-1.jpg'
      },
      {
        productId: 'watch-002',
        title: 'Silver Blue Dial Watch',
        priceILS: 3200,
        qty: 1,
        image: '/src/assets/products/watch-silver-1.jpg'
      }
    ],
    subtotalILS: 4100,
    shippingILS: 0,
    totalILS: 4100,
    shippingAddress: {
      firstName: 'Moshe',
      lastName: 'Israeli',
      email: 'moshe.israeli@walla.com',
      phone: '+972-50-555-6666',
      street: 'HaYarkon 88',
      city: 'Tel Aviv',
      zipCode: '6342109',
      country: 'Israel'
    },
    paymentMethod: 'credit_card',
    createdAt: '2024-01-28T11:45:00Z',
    updatedAt: '2024-01-29T08:30:00Z'
  },
  {
    id: 'order-004',
    userId: 'user-004',
    orderNumber: 'ORD-004-2024',
    status: 'confirmed',
    items: [
      {
        productId: 'suit-003',
        title: 'Gray Pinstripe Classic Suit',
        priceILS: 3199,
        qty: 1,
        image: '/src/assets/products/suit-gray-1.jpg'
      },
      {
        productId: 'perfume-003',
        title: 'Royal Oud Premium',
        priceILS: 750,
        qty: 1,
        image: '/src/assets/products/perfume-3.jpg'
      }
    ],
    subtotalILS: 3949,
    shippingILS: 0,
    totalILS: 3949,
    shippingAddress: {
      firstName: 'Avi',
      lastName: 'Goldberg',
      email: 'avi.goldberg@gmail.com',
      phone: '+972-52-777-8888',
      street: 'Allenby 156',
      city: 'Tel Aviv',
      zipCode: '6581123',
      country: 'Israel'
    },
    paymentMethod: 'bank_transfer',
    createdAt: '2024-01-30T13:20:00Z',
    updatedAt: '2024-01-30T15:10:00Z'
  },
  {
    id: 'order-005',
    userId: 'user-005',
    orderNumber: 'ORD-005-2024',
    status: 'pending',
    items: [
      {
        productId: 'watch-003',
        title: 'Black Steel Sports Watch',
        priceILS: 4200,
        qty: 1,
        image: '/src/assets/products/watch-black-1.jpg'
      },
      {
        productId: 'perfume-002',
        title: 'Fresh Morning Essence',
        priceILS: 380,
        qty: 1,
        image: '/src/assets/products/perfume-2.jpg'
      }
    ],
    subtotalILS: 4580,
    shippingILS: 0,
    totalILS: 4580,
    shippingAddress: {
      firstName: 'Roni',
      lastName: 'Sharon',
      email: 'roni.sharon@hotmail.com',
      phone: '+972-54-999-0000',
      street: 'King George 67',
      city: 'Jerusalem',
      zipCode: '9426238',
      country: 'Israel'
    },
    paymentMethod: 'credit_card',
    createdAt: '2024-02-01T09:30:00Z',
    updatedAt: '2024-02-01T09:30:00Z'
  }
];