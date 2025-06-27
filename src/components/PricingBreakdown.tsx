'use client';

import { useCart } from '@/context/CartProvider';
import { FREE_DELIVERY_THRESHOLD } from '@/lib/constants';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export function PricingBreakdown() {
    const { totalPrice, deliveryFee, codCharge, grandTotal, cartCount } = useCart();
    const isFreeDelivery = deliveryFee === 0;

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>Pricing Breakdown</CardTitle>
                {cartCount > 0 && !isFreeDelivery && (
                     <CardDescription>Add items worth ₹{FREE_DELIVERY_THRESHOLD - totalPrice} more for FREE delivery!</CardDescription>
                )}
                 {isFreeDelivery && cartCount > 0 && (
                     <CardDescription>You've unlocked FREE delivery! 🎉</CardDescription>
                )}
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal ({cartCount} items)</span>
                    <span>₹{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery Charges</span>
                    <span>{isFreeDelivery ? <span className="text-green-600 font-medium">FREE</span> : `₹${deliveryFee.toFixed(2)}`}</span>
                </div>
                 {codCharge > 0 && (
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Cash on Delivery Fee</span>
                        <span>₹{codCharge.toFixed(2)}</span>
                    </div>
                )}
                <Separator />
                <div className="flex justify-between font-bold text-base">
                    <span>Grand Total</span>
                    <span>₹{grandTotal.toFixed(2)}</span>
                </div>
            </CardContent>
        </Card>
    );
}
