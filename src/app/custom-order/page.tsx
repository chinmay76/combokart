import { CustomOrderForm } from "./CustomOrderForm";

export const metadata = {
  title: 'Custom Orders',
  description: 'Request a custom-made combo kit tailored to your needs and budget. We love creating unique gifts!',
};

export default function CustomOrderPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-16 sm:py-24">
       <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-5xl">
            Create Your Own Combo!
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Have a special occasion or a unique idea? We’ll create a custom combo just for you.
          </p>
        </div>
        <div className="mt-12">
            <CustomOrderForm />
        </div>
    </div>
  );
}
