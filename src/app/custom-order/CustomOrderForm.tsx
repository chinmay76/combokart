
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  whatsapp: z.string().min(10, { message: 'Please enter a valid WhatsApp number.' }).regex(/^\+?[1-9]\d{1,14}$/, { message: 'Invalid phone number format.' }),
  occasion: z.string().min(3, { message: 'Please specify the occasion.' }),
  quantity: z.coerce.number().min(1, { message: 'Quantity must be at least 1.' }),
  budget: z.coerce.number().min(100, { message: 'Budget must be at least ₹100.' }),
  details: z.string().optional(),
});

export function CustomOrderForm() {
    const { toast } = useToast();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            whatsapp: '',
            occasion: '',
            quantity: 1,
            budget: 500,
            details: '',
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log('Custom Order Request:', values);
        toast({
            title: 'Request Sent! 🎉',
            description: 'We have received your custom order request and will contact you on WhatsApp shortly.',
        });
        form.reset();
    }

    return (
      <Card className="border-border shadow-lg">
          <CardHeader>
              <CardTitle>Tell Us What You Need</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Your Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., Priya Sharma" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="whatsapp"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>WhatsApp Number</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., 919876543210" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="occasion"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Occasion</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., Birthday, Corporate Gifting" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="quantity"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Quantity</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="budget"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Budget per Kit (₹)</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                     <FormField
                        control={form.control}
                        name="details"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Any other details?</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="Tell us more about what you're looking for..." {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" className="w-full" size="lg">Send Request</Button>
                </form>
            </Form>
        </CardContent>
      </Card>
    );
}
