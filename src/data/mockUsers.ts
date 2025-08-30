import { User } from '@/store/slices/authSlice';

export const mockUsers: (User & { password: string })[] = [
  {
    id: 'admin-001',
    username: 'ADMIN',
    email: 'admin@gentlemans.com',
    password: 'ADMIN1',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    phone: '+972-50-123-4567',
    address: {
      street: 'Dizengoff 123',
      city: 'Tel Aviv',
      zipCode: '6473424',
      country: 'Israel'
    }
  },
  {
    id: 'user-001',
    username: 'david_cohen',
    email: 'david.cohen@gmail.com',
    password: 'password123',
    firstName: 'David',
    lastName: 'Cohen',
    role: 'customer',
    phone: '+972-52-111-2222',
    address: {
      street: 'Ben Yehuda 45',
      city: 'Jerusalem',
      zipCode: '9414001',
      country: 'Israel'
    }
  },
  {
    id: 'user-002',
    username: 'yoni_levi',
    email: 'yoni.levi@outlook.com',
    password: 'mypass456',
    firstName: 'Yoni',
    lastName: 'Levi',
    role: 'customer',
    phone: '+972-54-333-4444',
    address: {
      street: 'Rothschild 12',
      city: 'Tel Aviv',
      zipCode: '6571892',
      country: 'Israel'
    }
  },
  {
    id: 'user-003',
    username: 'moshe_israeli',
    email: 'moshe.israeli@walla.com',
    password: 'secure789',
    firstName: 'Moshe',
    lastName: 'Israeli',
    role: 'customer',
    phone: '+972-50-555-6666',
    address: {
      street: 'HaYarkon 88',
      city: 'Tel Aviv',
      zipCode: '6342109',
      country: 'Israel'
    }
  },
  {
    id: 'user-004',
    username: 'avi_goldberg',
    email: 'avi.goldberg@gmail.com',
    password: 'pass1234',
    firstName: 'Avi',
    lastName: 'Goldberg',
    role: 'customer',
    phone: '+972-52-777-8888',
    address: {
      street: 'Allenby 156',
      city: 'Tel Aviv',
      zipCode: '6581123',
      country: 'Israel'
    }
  },
  {
    id: 'user-005',
    username: 'roni_sharon',
    email: 'roni.sharon@hotmail.com',
    password: 'mypassword',
    firstName: 'Roni',
    lastName: 'Sharon',
    role: 'customer',
    phone: '+972-54-999-0000',
    address: {
      street: 'King George 67',
      city: 'Jerusalem',
      zipCode: '9426238',
      country: 'Israel'
    }
  }
];