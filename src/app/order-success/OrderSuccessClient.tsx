'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useState } from 'react';

export default function OrderSuccessClient() {
    const searchParams = useSearchParams();
    const paymentMethod = searchParams.get('payment');
    const total = searchParams.get('total');
    
    // Use state to prevent hydration mismatch with random number
    const [orderId, setOrderId] = useState('');

    useEffect(() => {
        setOrderId(`CK${Math.floor(1000 + Math.random() * 9000)}`);
    }, []);

    const isCod = paymentMethod === 'cod';

    const UpiCard = () => (
      <>
        <CardTitle className="mt-4 text-3xl font-bold font-headline">Almost there!</CardTitle>
        <CardDescription className="mt-2 text-lg text-muted-foreground">Your order request has been received.</CardDescription>
        <CardContent className="space-y-6 mt-6">
          <p>To confirm your order and begin processing, please complete the required prepayment. You'll receive a confirmation on WhatsApp shortly after payment.</p>
          <div className="rounded-lg border bg-secondary/50 p-6">
            <h3 className="text-lg font-semibold">Complete Your Payment</h3>
            <p className="mt-2 text-muted-foreground">Please scan the QR code below to prepay ₹50 and confirm your order.</p>
            <div className="mt-4 flex justify-center">
              <Image 
                src="https://images.unsplash.com/photo-1612145739343-c4e8a4a5e3e3?q=80&w=200"
                alt="UPI QR Code"
                width={200}
                height={200}
                data-ai-hint="QR code"
              />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">After payment, please send a screenshot to our WhatsApp number.</p>
          </div>
           <p className="text-sm text-muted-foreground text-center pt-2">
            Once confirmed, you can cancel your order within 2 hours. Please contact us on WhatsApp for any changes.
          </p>
        </CardContent>
      </>
    );

    const CodCard = () => (
        <>
            <CardTitle className="mt-4 text-3xl font-bold font-headline">Order Confirmed!</CardTitle>
            <CardDescription className="mt-2 text-lg text-muted-foreground">Thank you for your purchase!</CardDescription>
            <CardContent className="space-y-6 mt-6">
                 <p>Your Cash on Delivery order <span className="font-bold">#{orderId}</span> is confirmed and will be shipped soon. Please keep <span className="font-bold">₹{total}</span> ready.</p>
                 <p>We'll notify you on WhatsApp once it's out for delivery. Thank you for shopping with ComboKart! 🎁</p>
                 <div className="border-t pt-4 mt-4">
                    <p className="text-sm text-muted-foreground">
                        Need to make changes? Orders can be cancelled within 2 hours of placing them. Please contact us on WhatsApp to request a cancellation.
                    </p>
                </div>
            </CardContent>
        </>
    )
    
    // Don't render until orderId is generated on the client
    if (!orderId) {
      return null;
    }

    return (
        <div className="container mx-auto max-w-2xl px-4 py-16 sm:py-24">
            <Card className="text-center shadow-xl">
                <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                        <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    {isCod ? <CodCard /> : <UpiCard />}
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild size="lg">
                        <Link href="/shop">Continue Shopping</Link>
                    </Button>
                     <Button asChild size="lg" variant="outline">
                        <Link href={`/track-order?orderId=${orderId}`}>Track Your Order</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
