import { CheckoutForm } from './CheckoutForm';
import { PricingBreakdown } from '@/components/PricingBreakdown';

export const metadata = {
  title: 'Checkout',
  description: 'Complete your purchase from ComboKart.',
};

export default function CheckoutPage() {

    return (
        <div className="container mx-auto max-w-7xl px-4 py-8 sm:py-12">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold font-headline">Checkout</h1>
                <p className="text-muted-foreground mt-2">Almost there! Just a few more details.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="md:col-span-1">
                    <CheckoutForm />
                </div>
                <div className="md:col-span-1">
                    <div className="sticky top-24">
                        <PricingBreakdown />
                    </div>
                </div>
            </div>
        </div>
    );
}
