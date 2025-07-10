import Image from 'next/image';

export const metadata = {
  title: 'About Us',
  description: 'Learn the story behind ComboKart - from a humble beginning to delivering joy across Mumbai.',
};

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-5xl">
            Our Story
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            From a 1BHK in Kandivali, with love.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold font-headline">It all started with 50 Rakhi kits...</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              ComboKart was born out of a simple idea in a small 1BHK in Kandivali, Mumbai. It was the festive season of Rakhi, and our founder, Chinmay Gujar, wanted to create something special that captured the essence of the festival without the hassle of running to multiple shops.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              He started with just 50 handmade Rakhi kits, pouring his heart into every single one. The response from friends and family was overwhelming! That's when we knew we were onto something special.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Today, we are proud to be delivering our lovingly crafted combo kits all across Mumbai, celebrating every festival with you. Our mission remains the same: to deliver joy and convenience, one festive combo at a time.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <Image
              src="https://images.unsplash.com/photo-1594950343354-99a44a7f05f4?q=80&w=600"
              alt="Founder packing a kit"
              width={600}
              height={400}
              className="rounded-xl shadow-lg"
              data-ai-hint="man packing gift"
            />
          </div>
        </div>

        <div className="mt-24">
            <h2 className="text-3xl font-bold font-headline text-center">Behind The Scenes</h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                <Image src="https://images.unsplash.com/photo-1558655146-24b94634267e?q=80&w=600" alt="Packing materials" width={600} height={400} className="rounded-xl shadow-lg" data-ai-hint="gift wrapping supplies" />
                <Image src="https://images.unsplash.com/photo-1571285038392-8097946d4999?q=80&w=600" alt="Finished kits ready for delivery" width={600} height={400} className="rounded-xl shadow-lg" data-ai-hint="stacked gift boxes" />
                <Image src="https://images.unsplash.com/photo-1556742514-f37b6c374668?q=80&w=600" alt="A happy customer's photo" width={600} height={400} className="rounded-xl shadow-lg" data-ai-hint="happy customer receiving" />
            </div>
        </div>
      </div>
    </div>
  );
}
