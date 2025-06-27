import { TrackOrder } from '@/components/TrackOrder';
import { trackOrder } from '@/api/shiprocket';

export const metadata = {
  title: 'Track Your Order',
  description: 'Check the status of your ComboKart order.',
};

type TrackOrderPageProps = {
    searchParams: { [key: string]: string | string[] | undefined };
};

export default async function TrackOrderPage({ searchParams }: TrackOrderPageProps) {
  const orderId = searchParams?.orderId as string | undefined;
  
  // You can pre-fetch tracking info if an orderId is in the URL
  const initialTrackingResult = orderId ? await trackOrder(orderId) : null;
  
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16 sm:py-24">
       <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-5xl">
            Track Your Order
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Enter your Order ID to see the latest status of your delivery.
          </p>
        </div>
        <div className="mt-12">
            <TrackOrder initialOrderId={orderId} initialTrackingResult={initialTrackingResult} />
        </div>
    </div>
  );
}
