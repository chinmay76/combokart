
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
import { Info } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'A valid phone number is required'),
  address: z.string().min(10, 'A detailed address is required'),
  pincode: z.string().length(6, 'Pincode must be 6 digits'),
});

export function CheckoutForm() {
    const { toast } = useToast();
    const router = useRouter();
    const { clearCart, totalPrice } = useCart();
    
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            phone: '',
            address: '',
            pincode: '',
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log('Checkout Details:', values);
        
        clearCart();
        
        toast({
            title: 'Order Request Sent! 🥳',
            description: 'Please complete the prepayment to confirm your order.',
        });
        
        router.push(`/order-success?payment=upi`);
    }

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>Delivery Details</CardTitle>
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
                        
                        <Alert>
                            <Info className="h-4 w-4" />
                            <AlertTitle>Payment Policy</AlertTitle>
                            <AlertDescription>
                                To confirm your order, a prepayment of ₹50 via UPI is required. The rest of the amount is payable on delivery.
                            </AlertDescription>
                        </Alert>
                        
                        <Button type="submit" size="lg" className="w-full">
                            Place Order (Total: ₹{totalPrice})
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
