
'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

function SuccessContent() {
    const searchParams = useSearchParams();
    const paymentMethod = searchParams.get('payment');

    return (
        <div className="container mx-auto max-w-2xl px-4 py-16 sm:py-24">
            <Card className="text-center shadow-xl">
                <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                        <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <CardTitle className="mt-4 text-3xl font-bold font-headline">Order Placed Successfully!</CardTitle>
                    <CardDescription className="mt-2 text-lg text-muted-foreground">Thank you for shopping with ComboKart.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <p>We've received your order and will start processing it right away. You'll receive a confirmation on WhatsApp shortly.</p>
                    
                    {paymentMethod === 'upi' && (
                        <div className="rounded-lg border bg-secondary/50 p-6">
                            <h3 className="text-lg font-semibold">Complete Your Payment</h3>
                            <p className="mt-2 text-muted-foreground">Please scan the QR code below to prepay ₹50 and confirm your order.</p>
                            <div className="mt-4 flex justify-center">
                                <Image 
                                    src="https://placehold.co/200x200.png"
                                    alt="UPI QR Code"
                                    width={200}
                                    height={200}
                                    data-ai-hint="QR code"
                                />
                            </div>
                             <p className="mt-4 text-sm text-muted-foreground">After payment, please send a screenshot to our WhatsApp number.</p>
                        </div>
                    )}

                    <Button asChild size="lg" className="w-full sm:w-auto">
                        <Link href="/shop">Continue Shopping</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}


export default function OrderSuccessPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SuccessContent />
        </Suspense>
    )
}
