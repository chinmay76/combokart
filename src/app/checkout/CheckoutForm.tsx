
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'A valid phone number is required'),
  address: z.string().min(10, 'A detailed address is required'),
  pincode: z.string().length(6, 'Pincode must be 6 digits'),
  paymentMethod: z.enum(['cod', 'upi'], {
    required_error: 'You need to select a payment method.',
  }),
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
            paymentMethod: 'cod',
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log('Checkout Details:', values);
        
        clearCart();
        
        toast({
            title: 'Order Placed Successfully! 🥳',
            description: 'Thank you for your purchase. We will be in touch shortly.',
        });
        
        router.push(`/order-success?payment=${values.paymentMethod}`);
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
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                  className="flex flex-col space-y-2"
                                >
                                  <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4">
                                    <FormControl>
                                      <RadioGroupItem value="cod" />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                      Cash on Delivery (COD)
                                    </FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4">
                                    <FormControl>
                                      <RadioGroupItem value="upi" />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                      Prepay ₹50 via UPI, Pay Rest on Delivery
                                    </FormLabel>
                                  </FormItem>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <Button type="submit" size="lg" className="w-full">
                            Place Order (Total: ₹{totalPrice})
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
