
import type { Product } from './types';

const products: Product[] = [
  {
    id: '1',
    name: 'Classic Rakhi Celebration Kit',
    slug: 'classic-rakhi-kit',
    description: 'A beautiful, traditional Rakhi kit perfect for celebrating the bond between siblings. Everything you need in one box.',
    whatsInside: ['1 Designer Rakhi', 'Roli & Chawal', 'A small box of chocolates', 'Personalized greeting card'],
    price: 499,
    images: ['https://images.unsplash.com/photo-1628054941272-7327339b1a13?q=80&w=600', 'https://images.unsplash.com/photo-1599591436151-39463c8a3c26?q=80&w=600', 'https://images.unsplash.com/photo-1574538800929-37f8f9a25b5e?q=80&w=600'],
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
    images: ['https://images.unsplash.com/photo-1527782415846-5d6e268f307a?q=80&w=600', 'https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=600'],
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
    images: ['https://images.unsplash.com/photo-1604514216934-6385f09971ae?q=80&w=600', 'https://images.unsplash.com/photo-1597336306359-601e3d360098?q=80&w=600', 'https://images.unsplash.com/photo-1603218206841-6927806f3e1f?q=80&w=600'],
    category: 'Diwali',
    deliveryTime: '3-4 days in Mumbai',
    aiHint: 'diwali gifts'
  },
  {
    id: '4',
    name: 'Pooja Samagri Set',
    slug: 'pooja-samagri-set',
    description: 'A complete set of essential items for your home pooja, carefully packed for your convenience.',
    whatsInside: ['Incense sticks', 'Camphor', 'Cotton wicks', 'Ghee', 'Small idols'],
    price: 599,
    images: ['https://images.unsplash.com/photo-1610484843916-3c72a884a28d?q=80&w=600'],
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
    images: ['https://images.unsplash.com/photo-1456735185918-a695b2149b04?q=80&w=600', 'https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=600'],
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
    images: ['https://images.unsplash.com/photo-1542900709-b5a1b328a6f4?q=80&w=600', 'https://images.unsplash.com/photo-1516975080355-df3c8378d384?q=80&w=600'],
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
    images: ['https://images.unsplash.com/photo-1562973717-375836e68b59?q=80&w=600', 'https://images.unsplash.com/photo-1563212877-331c0354c4f4?q=80&w=600', 'https://images.unsplash.com/photo-1611095965413-509923a13f10?q=80&w=600'],
    category: 'Rakhi',
    deliveryTime: '2-3 days in Mumbai',
    aiHint: 'luxury gift box'
  },
  {
    id: '8',
    name: 'Corporate Diwali Gift Box',
    slug: 'corporate-diwali-gift-box',
    description: 'An elegant and thoughtful Diwali gift box for employees and clients. Custom branding available for bulk orders.',
    whatsInside: ['Custom branded diary & pen', 'Dry fruits assortment', '2 Designer Diyas', 'Thank you card'],
    price: 999,
    images: ['https://images.unsplash.com/photo-1505507005436-e63c0a9169a9?q=80&w=600'],
    category: 'Diwali',
    deliveryTime: '3-4 days in Mumbai',
    aiHint: 'corporate gift'
  },
  {
    id: '9',
    name: 'Vibrant Holi Celebration Kit',
    slug: 'vibrant-holi-kit',
    description: 'Celebrate the festival of colors with this all-in-one Holi kit. Contains organic gulal, pichkari, and festive sweets.',
    whatsInside: ['2 packets of Organic Gulal (100g each)', '1 Water Gun (Pichkari)', '1 packet of Gujiya sweets', '1 packet of Thandai mix'],
    price: 799,
    images: ['https://images.unsplash.com/photo-1614945283401-ee3570560943?q=80&w=600'],
    category: 'Gifting',
    deliveryTime: '2-3 days in Mumbai',
    aiHint: 'holi festival'
  },
  {
    id: '10',
    name: 'Get Well Soon Care Package',
    slug: 'get-well-soon-package',
    description: 'Send a bundle of comfort and care to a loved one. This thoughtful package is designed to bring a little sunshine to their day.',
    whatsInside: ['A cozy mug', 'Herbal tea selection', 'A comforting book', 'A handwritten "Get Well" card', 'A small jar of honey'],
    price: 950,
    images: ['https://images.unsplash.com/photo-1560015439-74071a3a4163?q=80&w=600'],
    category: 'Gifting',
    deliveryTime: '2-3 days in Mumbai',
    aiHint: 'get well gift'
  },
  {
    id: '11',
    name: '"Self-Care Sunday" Kit',
    slug: 'self-care-sunday-kit',
    description: 'The perfect kit to unwind and relax. Treat yourself or a friend to a mini spa day at home.',
    whatsInside: ['Scented Candle', 'Aromatherapy bath bomb', 'Sheet face mask', 'A bar of artisanal chocolate', 'A calming playlist QR code'],
    price: 850,
    images: ['https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600', 'https://images.unsplash.com/photo-1597839219216-a773cb2441c3?q=80&w=600'],
    category: 'Gifting',
    deliveryTime: '2-3 days in Mumbai',
    aiHint: 'spa gift set'
  },
  {
    id: '12',
    name: '"New Mom & Baby" Hamper',
    slug: 'new-mom-baby-hamper',
    description: 'A thoughtful gift for the new mother and her little one. Includes essentials for both.',
    whatsInside: ['Organic baby lotion', 'A soft cotton baby onesie', 'Lactation tea for mom', 'Nourishing snack bar for mom', 'A cute rattle toy'],
    price: 1499,
    images: ['https://images.unsplash.com/photo-1599619351208-3e6c848d6e27?q=80&w=600'],
    category: 'Gifting',
    deliveryTime: '2-3 days in Mumbai',
    aiHint: 'baby shower gift'
  }
];

export const getProducts = () => products;

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const getCategories = () => [...new Set(products.map(p => p.category))];
