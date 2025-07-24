import { BoxBuilder } from "./BoxBuilder";

export const metadata = {
  title: 'Build Your Own Combo',
  description: 'Create a personalized gift box by choosing your favorite items. A truly unique gift for any occasion.',
};

export default function CustomOrderPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16 sm:py-24">
       <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-5xl">
            Build Your Own Combo!
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Select a box, fill it with goodies, and create the perfect gift.
          </p>
        </div>
        <div className="mt-12">
            <BoxBuilder />
        </div>
    </div>
  );
}
