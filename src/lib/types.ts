export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  whatsInside: string[];
  price: number;
  images: string[];
  category: 'Rakhi' | 'Diwali' | 'Gifting' | 'School';
  deliveryTime: string;
  aiHint?: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
