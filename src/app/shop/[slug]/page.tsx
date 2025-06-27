import { getProductBySlug, getProducts } from '@/lib/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Check, ShoppingCart } from 'lucide-react';
import { WHATSAPP_LINK } from '@/lib/constants';
import { AddToCartButton } from './AddToCartButton';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const products = getProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return { title: 'Product Not Found' }
  }
  return {
    title: product.name,
    description: product.description,
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <Carousel className="w-full">
            <CarouselContent>
              {product.images.map((img, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-square w-full overflow-hidden rounded-xl border">
                    <Image
                      src={img}
                      alt={`${product.name} - Image ${index + 1}`}
                      width={600}
                      height={600}
                      className="h-full w-full object-cover"
                      data-ai-hint={product.aiHint || 'gift box detail'}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>

        <div>
          <h1 className="text-3xl font-bold font-headline md:text-4xl">{product.name}</h1>
          <p className="mt-4 text-3xl font-bold text-primary">₹{product.price}</p>
          <p className="mt-4 text-muted-foreground">{product.description}</p>
          
          <div className="mt-6">
            <h2 className="text-xl font-semibold">What's Inside?</h2>
            <ul className="mt-4 list-none space-y-2">
              {product.whatsInside.map((item, index) => (
                <li key={index} className="flex items-start">
                  <Check className="mr-2 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="mt-6">
             <p className="text-sm text-muted-foreground">
                <span className="font-semibold">Delivery:</span> {product.deliveryTime}
             </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <AddToCartButton product={product} />
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">Buy on WhatsApp</a>
            </Button>
          </div>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            <p>Prepay ₹50, Pay Rest on Delivery</p>
          </div>
        </div>
      </div>
    </div>
  );
}
