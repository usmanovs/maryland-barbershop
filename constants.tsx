
import { Service, Barber } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'The Signature Cut',
    description: 'Precision haircut, stimulating scalp massage, and hot towel finish.',
    price: '$55',
    duration: '45 min'
  },
  {
    id: '2',
    name: 'Royal Shave',
    description: 'Straight razor shave with pre-shave oil, hot towel therapy, and soothing balm.',
    price: '$45',
    duration: '30 min'
  },
  {
    id: '3',
    name: 'Beard Sculpting',
    description: 'Custom beard shaping and trimming followed by premium conditioning oil.',
    price: '$35',
    duration: '30 min'
  },
  {
    id: '4',
    name: 'The Full Manor Experience',
    description: 'The Signature Cut plus the Royal Shave. The ultimate grooming ritual.',
    price: '$90',
    duration: '90 min'
  }
];

export const BARBERS: Barber[] = [
  {
    id: '1',
    name: 'Marcus Thorne',
    specialty: 'Master Barber & Fade Expert',
    bio: 'With 15 years in the industry, Marcus specializes in high-precision skin fades and modern textures.',
    imageUrl: 'https://picsum.photos/seed/marcus/400/500'
  },
  {
    id: '2',
    name: 'Elias Vance',
    specialty: 'Traditional Shave Specialist',
    bio: 'Elias brings the art of the straight razor back to life with his meticulous hot-towel techniques.',
    imageUrl: 'https://picsum.photos/seed/elias/400/500'
  },
  {
    id: '3',
    name: 'Julian Reed',
    specialty: 'Creative Stylist',
    bio: 'A visionary in long-length men\'s styling and executive classic looks.',
    imageUrl: 'https://picsum.photos/seed/julian/400/500'
  }
];

export const BARBERSHOP_INFO = {
  name: 'The Manor Barber',
  address: '235 Kentlands Blvd, Gaithersburg, MD 20878',
  phone: '(301) 555-0198',
  hours: [
    { day: 'Mon - Fri', time: '10:00 AM - 8:00 PM' },
    { day: 'Saturday', time: '9:00 AM - 6:00 PM' },
    { day: 'Sunday', time: 'Closed' }
  ]
};
