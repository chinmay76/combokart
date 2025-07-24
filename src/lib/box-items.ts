
import type { BoxItem, BoxStyle } from './types';

export const BOX_STYLES: BoxStyle[] = [
    { id: 'style1', name: 'Classic Kraft Box', price: 50, image: 'https://images.unsplash.com/photo-1617990287228-4355a29a656a?q=80&w=600', aiHint: 'kraft paper box' },
    { id: 'style2', name: 'Premium White Box', price: 80, image: 'https://images.unsplash.com/photo-1594213192386-3f5f608a68d7?q=80&w=600', aiHint: 'white gift box' },
];

export const BOX_ITEMS: BoxItem[] = [
    { id: 'item1', name: 'Artisanal Chocolate Bar', price: 150, image: 'https://images.unsplash.com/photo-1571396023883-a2a9c4a52c50?q=80&w=400', category: 'Sweets', aiHint: 'chocolate bar' },
    { id: 'item2', name: 'Scented Candle', price: 200, image: 'https://images.unsplash.com/photo-1614036134377-62024e4c4e23?q=80&w=400', category: 'Decor', aiHint: 'scented candle' },
    { id: 'item3', name: 'Pack of Assorted Nuts', price: 120, image: 'https://images.unsplash.com/photo-1601924349924-e68427ba8de6?q=80&w=400', category: 'Sweets', aiHint: 'assorted nuts' },
    { id: 'item4', name: 'Hand-painted Diya Set', price: 90, image: 'https://images.unsplash.com/photo-1542822035-96232b7f794e?q=80&w=400', category: 'Decor', aiHint: 'clay diya' },
    { id: 'item5', name: 'Herbal Tea Sachets', price: 100, image: 'https://images.unsplash.com/photo-1597354924046-9578107f0f62?q=80&w=400', category: 'Sweets', aiHint: 'tea bags' },
    { id: 'item6', name: 'Miniature Succulent Plant', price: 180, image: 'https://images.unsplash.com/photo-1509423350616-3659f5293a35?q=80&w=400', category: 'Decor', aiHint: 'succulent plant' },
    { id: 'item7', name: 'Gourmet Coffee Pouch', price: 160, image: 'https://images.unsplash.com/photo-1511920183359-3b56f82b7531?q=80&w=400', category: 'Sweets', aiHint: 'coffee pouch' },
    { id: 'item8', name: 'Artisanal Soap Bar', price: 130, image: 'https://images.unsplash.com/photo-1600857544200-b2f66d24a35c?q=80&w=400', category: 'Decor', aiHint: 'soap bar' },
];

export const getBoxItemCategories = () => [...new Set(BOX_ITEMS.map(p => p.category))];
