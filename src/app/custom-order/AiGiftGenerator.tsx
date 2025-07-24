
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { LoaderCircle, Wand2, PartyPopper, Bot } from 'lucide-react';
import { generateCustomGiftIdeas, type CustomGiftOutput } from '@/ai/flows/custom-gift-generator';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/context/CartProvider';

const formSchema = z.object({
  occasion: z.string().min(3, 'Occasion is required'),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
  budgetPerKit: z.coerce.number().min(100, 'Budget must be at least ₹100'),
  details: z.string().optional(),
});

export function AiGiftGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<CustomGiftOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const { addToCart } = useCart();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      occasion: '',
      quantity: 1,
      budgetPerKit: 500,
      details: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setResults(null);
    try {
      const ideas = await generateCustomGiftIdeas(values);
      setResults(ideas);
    } catch (e: any) {
      setError('Sorry, we couldn\'t generate ideas right now. Please try again in a moment.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  const handleIdeaAddToCart = (idea: CustomGiftOutput['ideas'][0], quantity: number) => {
     const customProduct = {
        id: `custom-ai-${Date.now()}`,
        name: idea.ideaName,
        slug: `custom-ai-idea-${Date.now()}`,
        price: idea.suggestedPrice,
        images: ['https://placehold.co/400x400.png'], // Placeholder image for AI idea
        description: idea.description,
        whatsInside: idea.items,
        isCustom: true,
        sku: 'AI-CUSTOM-001',
        stock: quantity, // Stock is based on the requested quantity
        minStock: 1,
        costPrice: idea.suggestedPrice * 0.6, // Dummy cost price
        category: 'Gifting' as const,
        deliveryTime: '3-5 days in Mumbai',
        aiHint: 'custom gift idea'
    };

    addToCart(customProduct, quantity);
  }

  return (
    <Card className="shadow-lg relative overflow-hidden mb-12">
      <CardHeader className="bg-gradient-to-br from-primary/20 to-secondary/20">
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Wand2 /> AI Gift Idea Generator
        </CardTitle>
        <CardDescription>
          Tell us your needs, and our AI will craft the perfect gift combo ideas for you!
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormField control={form.control} name="occasion" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Occasion</FormLabel>
                        <FormControl><Input placeholder="e.g., Birthday, Diwali, Corporate" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="quantity" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Quantity</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="budgetPerKit" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Budget per Kit (₹)</FormLabel>
                        <FormControl><Input type="number" step="50" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
            </div>
            <div className="md:col-span-2">
                <FormField control={form.control} name="details" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Preferences or Details (Optional)</FormLabel>
                        <FormControl><Textarea placeholder="e.g., 'For a 5-year-old boy', 'Eco-friendly items only'" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
            </div>
            <div className="md:col-span-2 text-center">
                 <Button type="submit" disabled={isLoading} size="lg">
                    {isLoading ? <LoaderCircle className="animate-spin" /> : <Wand2 />}
                    Generate Ideas
                </Button>
            </div>
          </form>
        </Form>

        {isLoading && (
            <div className="mt-8 text-center space-y-4 text-muted-foreground animate-pulse">
                <Bot className="mx-auto h-12 w-12" />
                <p>Our AI is brainstorming... <br />This might take a moment.</p>
            </div>
        )}

        {error && (
             <Alert variant="destructive" className="mt-8">
                <AlertTitle>Oops!</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {results && (
            <div className="mt-10">
                <h3 className="text-xl font-bold text-center mb-6 flex items-center justify-center gap-2">
                    <PartyPopper className="text-primary" /> Here are some ideas!
                </h3>
                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {results.ideas.map((idea, index) => (
                        <Card key={index} className="flex flex-col">
                            <CardHeader>
                                <CardTitle>{idea.ideaName}</CardTitle>
                                <CardDescription>{idea.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="font-semibold text-sm mb-2">Includes:</p>
                                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                    {idea.items.map((item, i) => <li key={i}>{item}</li>)}
                                </ul>
                            </CardContent>
                            <CardFooter className="flex justify-between items-center bg-secondary/50 p-4">
                                <span className="text-xl font-bold text-primary">₹{idea.suggestedPrice} <span className="text-sm font-normal text-muted-foreground">/kit</span></span>
                                <Button onClick={() => handleIdeaAddToCart(idea, form.getValues('quantity'))} size="sm">Add to Cart</Button>
                            </CardFooter>
                        </Card>
                    ))}
                 </div>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
