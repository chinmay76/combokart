
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info, Truck } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { PaymentMethod } from '@/lib/types';
import { COD_CHARGE } from '@/lib/constants';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'A valid phone number is required'),
  address: z.string().min(10, 'A detailed address is required'),
  pincode: z.string().length(6, 'Pincode must be 6 digits'),
  paymentMethod: z.enum(['upi', 'cod']),
});

export function CheckoutForm() {
    const { toast } = useToast();
    const router = useRouter();
    const { clearCart, grandTotal, paymentMethod, setPaymentMethod } = useCart();
    
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            phone: '',
            address: '',
            pincode: '',
            paymentMethod: 'upi',
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log('Checkout Details:', values);
        
        toast({
            title: 'Order Request Sent! 🥳',
            description: paymentMethod === 'upi' 
                ? 'Please complete the prepayment to confirm your order.'
                : 'Your order is confirmed and will be delivered soon.',
        });
        
        router.push(`/order-success?payment=${paymentMethod}&total=${grandTotal}`);
        
        clearCart();
    }

    const handlePaymentChange = (value: string) => {
        const method = value as PaymentMethod;
        form.setValue('paymentMethod', method);
        setPaymentMethod(method);
    }

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>Delivery & Payment</CardTitle>
                <CardDescription>Enter your details to complete the order.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl><Input placeholder="Your Name" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="phone" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl><Input placeholder="10-digit mobile number" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="address" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full Address</FormLabel>
                                <FormControl><Input placeholder="House no, Building, Street, Area" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="pincode" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Pincode</FormLabel>
                                <FormControl><Input placeholder="Mumbai Pincode" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        
                        <FormField
                          control={form.control}
                          name="paymentMethod"
                          render={({ field }) => (
                            <FormItem className="space-y-3">
                              <FormLabel>Payment Method</FormLabel>
                              <FormControl>
                                <RadioGroup
                                  onValueChange={handlePaymentChange}
                                  defaultValue={field.value}
                                  className="flex flex-col space-y-2"
                                >
                                  <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4">
                                    <FormControl>
                                      <RadioGroupItem value="upi" />
                                    </FormControl>
                                    <FormLabel className="font-normal w-full">
                                      UPI Prepayment (₹50) + Rest on Delivery
                                    </FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4">
                                    <FormControl>
                                      <RadioGroupItem value="cod" />
                                    </FormControl>
                                    <FormLabel className="font-normal w-full">
                                      Cash on Delivery (+₹{COD_CHARGE} Fee)
                                    </FormLabel>
                                  </FormItem>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        {paymentMethod === 'upi' && (
                             <Alert>
                                <Info className="h-4 w-4" />
                                <AlertTitle>Prepayment Required</AlertTitle>
                                <AlertDescription>
                                    To confirm your order, a prepayment of ₹50 via UPI is required. The rest is payable on delivery.
                                </AlertDescription>
                            </Alert>
                        )}
                         {paymentMethod === 'cod' && (
                             <Alert variant="default" className="bg-blue-50 border-blue-200">
                                <Truck className="h-4 w-4" />
                                <AlertTitle>Cash on Delivery</AlertTitle>
                                <AlertDescription>
                                    An extra fee of ₹{COD_CHARGE} is applied for COD orders. Please keep the exact change ready.
                                </AlertDescription>
                            </Alert>
                        )}
                        
                        <Button type="submit" size="lg" className="w-full">
                            Place Order (Total: ₹{grandTotal})
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
