import type { Product } from './types';

const products: Product[] = [
  {
    id: '1',
    name: 'Classic Rakhi Celebration Kit',
    slug: 'classic-rakhi-kit',
    description: 'A beautiful, traditional Rakhi kit perfect for celebrating the bond between siblings. Everything you need in one box.',
    whatsInside: ['1 Designer Rakhi', 'Roli & Chawal', 'A small box of chocolates', 'Personalized greeting card'],
    price: 499,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'Rakhi',
    deliveryTime: '2-3 days in Mumbai',
    aiHint: 'rakhi gift'
  },
  {
    id: '2',
    name: 'Kids Fun Rakhi Kit',
    slug: 'kids-fun-rakhi-kit',
    description: 'A playful Rakhi kit designed for kids, featuring a fun character Rakhi and some sweet treats.',
    whatsInside: ['1 Cartoon Character Rakhi', 'Dairy Milk Chocolate Bar', 'Small Toy', 'Roli & Chawal'],
    price: 349,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'Rakhi',
    deliveryTime: '2-3 days in Mumbai',
    aiHint: 'kids rakhi'
  },
  {
    id: '3',
    name: 'Sparkling Diwali Hamper',
    slug: 'sparkling-diwali-hamper',
    description: 'Light up your Diwali with this exquisite hamper filled with traditional sweets, diyas, and decorations.',
    whatsInside: ['4 Hand-painted Diyas', '100g Kaju Katli', '100g Besan Ladoo', 'Toran for door', 'Small Rangoli set'],
    price: 899,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'Diwali',
    deliveryTime: '3-4 days in Mumbai',
    aiHint: 'diwali gift'
  },
  {
    id: '4',
    name: 'Pooja Samagri Set',
    slug: 'pooja-samagri-set',
    description: 'A complete set of essential items for your home pooja, carefully packed for your convenience.',
    whatsInside: ['Incense sticks', 'Camphor', 'Cotton wicks', 'Ghee', 'Small idols'],
    price: 599,
    images: ['https://placehold.co/600x600.png'],
    category: 'Gifting',
    deliveryTime: '2-3 days in Mumbai',
    aiHint: 'prayer items'
  },
  {
    id: '5',
    name: 'Back to School Starter Kit',
    slug: 'back-to-school-kit',
    description: 'Get your little one ready for school with this essential starter pack. Makes for a great gift!',
    whatsInside: ['Pencil box', 'Set of 10 pencils', 'Eraser & Sharpener', 'A small notebook', 'Sticker sheet'],
    price: 450,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'School',
    deliveryTime: '2-3 days in Mumbai',
    aiHint: 'school supplies'
  },
  {
    id: '6',
    name: 'Birthday Return Gift Set',
    slug: 'birthday-return-gift-set',
    description: 'The perfect return gift for kids\' birthday parties. A fun and useful combo that children will love.',
    whatsInside: ['Small coloring book', 'Pack of crayons', 'A fun-shaped eraser', 'Lollipop'],
    price: 199,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'Gifting',
    deliveryTime: '2-3 days in Mumbai',
    aiHint: 'party favor'
  },
  {
    id: '7',
    name: 'Luxury Rakhi Hamper for Brother',
    slug: 'luxury-rakhi-hamper',
    description: 'A premium Rakhi hamper to make your brother feel extra special this Raksha Bandhan.',
    whatsInside: ['1 Premium Stone Rakhi', 'Ferrero Rocher pack', 'Perfume for Men', 'Engraved wooden plaque'],
    price: 1299,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'Rakhi',
    deliveryTime: '2-3 days in Mumbai',
    aiHint: 'luxury gift'
  },
  {
    id: '8',
    name: 'Corporate Diwali Gift Box',
    slug: 'corporate-diwali-gift-box',
    description: 'An elegant and thoughtful Diwali gift box for employees and clients. Custom branding available for bulk orders.',
    whatsInside: ['Custom branded diary & pen', 'Dry fruits assortment', '2 Designer Diyas', 'Thank you card'],
    price: 999,
    images: ['https://placehold.co/600x600.png'],
    category: 'Diwali',
    deliveryTime: '3-4 days in Mumbai',
    aiHint: 'corporate gift'
  }
];

export const getProducts = () => products;

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const getCategories = () => [...new Set(products.map(p => p.category))];
