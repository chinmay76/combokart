import { getCategories, getProducts } from '@/lib/products';
import { ShopClient } from './ShopClient';

export const metadata = {
  title: 'Shop All Kits',
  description: 'Browse our collection of handmade festive and seasonal combo kits.',
};

export default function ShopPage() {
  const products = getProducts();
  const categories = getCategories();

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline">Our Kits</h1>
        <p className="mt-2 text-lg text-muted-foreground">Find the perfect combo for any occasion.</p>
      </header>
      <ShopClient products={products} categories={categories} />
    </div>
  );
}
