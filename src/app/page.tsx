
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck, Sparkles, Wrench, Package, Star } from 'lucide-react';
import { getProducts } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { WHATSAPP_LINK } from '@/lib/constants';
import { ScrollAnimator } from '@/components/animations/ScrollAnimator';
import PersonalizedRecommendations from '@/components/ai/PersonalizedRecommendations';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

const benefits = [
  { icon: Truck, title: 'Fast Delivery', description: 'Get your festive kits delivered in 2-4 days across Mumbai.' },
  { icon: Sparkles, title: 'Handmade with Love', description: 'Each kit is crafted with personal care and attention to detail.' },
  { icon: Wrench, title: 'Easy Customization', description: 'Need something special? We can create custom combos for you.' },
  { icon: Package, title: 'Bulk Order Deals', description: 'Special prices for bulk and corporate orders. Get in touch!' },
];

const testimonials = [
  { name: 'Sneha S.', quote: 'The Rakhi kit was absolutely beautiful! My brother loved it. The delivery was super quick too. Highly recommended! ❤️', stars: 5 },
  { name: 'Rohan M.', quote: 'Ordered Diwali hampers for my office staff. The quality and packaging were top-notch. Everyone was so happy. Great job, ComboKart!', stars: 5 },
  { name: 'Anjali K.', quote: 'I needed a last-minute return gift set for my daughter\'s birthday. They created a custom set for me within my budget. So helpful!', stars: 5 },
];

function RecommendationsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(3)].map((_, i) => (
        <Card key={i} className="flex flex-col">
          <Skeleton className="h-64 w-full" />
          <CardContent className="flex-grow p-4 space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-8 w-1/2 mt-2" />
          </CardContent>
          <CardFooter className="p-4 pt-0">
            <Skeleton className="h-10 w-full" />
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

export default function Home() {
  const featuredProducts = getProducts().slice(0, 4);

  return (
    <div className="flex flex-col overflow-x-hidden">
      <section className="w-full bg-primary/20 py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-800 sm:text-5xl md:text-6xl font-headline">
            India’s Cutest Combo Kits
          </h1>
          <p className="mt-4 text-lg text-muted-foreground md:text-xl">
            Rakhi Special Now Live! 🪔
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/shop">Shop Now</Link>
          </Button>
        </div>
      </section>

      <section className="w-full bg-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <ScrollAnimator>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex flex-col items-center text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <benefit.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold">{benefit.title}</h3>
                  <p className="mt-1 text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </ScrollAnimator>
        </div>
      </section>

      <section className="w-full bg-secondary/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <ScrollAnimator>
            <h2 className="text-3xl font-bold text-center mb-12 font-headline">Featured Kits</h2>
          </ScrollAnimator>
          <ScrollAnimator>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </ScrollAnimator>
          <ScrollAnimator>
            <div className="text-center mt-12">
              <Button asChild variant="outline">
                <Link href="/shop">View All Kits</Link>
              </Button>
            </div>
          </ScrollAnimator>
        </div>
      </section>

      <section className="w-full bg-background py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <ScrollAnimator>
            <h2 className="text-3xl font-bold font-headline mb-4">Just For You 🎁</h2>
            <p className="text-lg text-muted-foreground md:text-xl max-w-2xl mx-auto">
              Can't find the perfect kit? Let's create something unique together!
            </p>
            <p className="mt-4 text-muted-foreground max-w-3xl mx-auto">
              Tell us your occasion, budget, and ideas, and our AI assistant can help you design a custom combo kit that's perfect for your needs. Ideal for corporate gifts, birthdays, or any special event.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="/custom-order">Create a Custom Gift</Link>
            </Button>
          </ScrollAnimator>
        </div>
      </section>
      
      <section className="w-full bg-secondary/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
           <ScrollAnimator>
            <h2 className="text-3xl font-bold text-center mb-12 font-headline">Picked Just For You</h2>
          </ScrollAnimator>
           <ScrollAnimator>
            <Suspense fallback={<RecommendationsSkeleton />}>
              <PersonalizedRecommendations />
            </Suspense>
          </ScrollAnimator>
        </div>
      </section>

      <section className="w-full bg-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <ScrollAnimator>
            <h2 className="text-3xl font-bold text-center mb-12 font-headline">What Our Customers Say</h2>
          </ScrollAnimator>
          <ScrollAnimator>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="flex flex-col bg-card rounded-xl shadow-md">
                  <CardHeader className="flex-grow p-6">
                    <div className="flex items-center mb-2">
                      {Array.from({ length: testimonial.stars }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-muted-foreground italic">&quot;{testimonial.quote}&quot;</p>
                  </CardHeader>
                  <CardFooter className="p-6 pt-0">
                    <p className="font-semibold">{testimonial.name}</p>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </ScrollAnimator>
        </div>
      </section>

      <section className="w-full bg-background py-16 md:py-24">
        <ScrollAnimator>
          <div className="container mx-auto px-4 text-center">
              <Image src="https://images.unsplash.com/photo-1614681376228-332247657933?q=80&w=100" alt="WhatsApp Icon" width={80} height={80} className="mx-auto mb-4 rounded-full" data-ai-hint="whatsapp logo" />
            <h2 className="text-3xl font-bold mb-2 font-headline">Need Custom Kits or Bulk Orders?</h2>
            <p className="text-lg text-muted-foreground mb-6">Chat with us directly on WhatsApp for a quick response!</p>
            <Button asChild size="lg">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </ScrollAnimator>
      </section>
    </div>
  );
}
