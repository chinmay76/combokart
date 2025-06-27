
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Sparkles, Lightbulb, LoaderCircle } from 'lucide-react';
import { generateCustomGiftIdeas, type CustomGiftOutput } from '@/ai/flows/custom-gift-generator';
import { Skeleton } from '@/components/ui/skeleton';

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

    const [generatedIdeas, setGeneratedIdeas] = useState<CustomGiftOutput | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    async function handleGenerateIdeas() {
      const { occasion, quantity, budget, details } = form.getValues();

      if (!occasion || !quantity || !budget) {
          toast({
              title: "Please fill in the details",
              description: "Occasion, Quantity, and Budget are needed to generate ideas.",
              variant: "destructive",
          });
          return;
      }

      setIsGenerating(true);
      setGeneratedIdeas(null);

      try {
          const result = await generateCustomGiftIdeas({
              occasion,
              quantity,
              budgetPerKit: budget,
              details: details || '',
          });
          setGeneratedIdeas(result);
      } catch (error) {
          console.error("Failed to generate custom gift ideas:", error);
          toast({
              title: "Error Generating Ideas",
              description: "There was a problem contacting our AI assistant. Please try again.",
              variant: "destructive",
          });
      } finally {
          setIsGenerating(false);
      }
    }


    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log('Custom Order Request:', values);
        toast({
            title: 'Request Sent! 🎉',
            description: 'We have received your custom order request and will contact you on WhatsApp shortly.',
        });
        form.reset();
        setGeneratedIdeas(null);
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
                                <FormLabel>Any other details? (or use AI ideas below)</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="Tell us more about what you're looking for..." {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="my-6 p-4 bg-secondary/50 rounded-lg border border-dashed">
                      <div className="text-center">
                        <h3 className="font-semibold">Need inspiration?</h3>
                        <p className="text-sm text-muted-foreground mb-4">Let our AI help you design the perfect, profitable gift kit!</p>
                        <Button type="button" onClick={handleGenerateIdeas} disabled={isGenerating}>
                            {isGenerating ? (
                                <><LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                            ) : (
                                <><Sparkles className="mr-2 h-4 w-4" /> Generate AI Ideas</>
                            )}
                        </Button>
                      </div>

                      {isGenerating && (
                          <div className="space-y-4 mt-6">
                              <p className="text-center text-muted-foreground">Our AI is brainstorming... 🤖</p>
                              {[...Array(2)].map((_, i) => (
                                  <Card key={i} className="bg-background/50">
                                      <CardHeader>
                                          <Skeleton className="h-6 w-3/4" />
                                      </CardHeader>
                                      <CardContent className="space-y-4">
                                          <Skeleton className="h-4 w-full" />
                                          <Skeleton className="h-4 w-5/6" />
                                          <Skeleton className="h-10 w-1/2 mt-4" />
                                      </CardContent>
                                      <CardFooter>
                                          <Skeleton className="h-10 w-full" />
                                      </CardFooter>
                                  </Card>
                              ))}
                          </div>
                      )}

                      {generatedIdeas && generatedIdeas.ideas.length > 0 && (
                          <div className="space-y-6 mt-6">
                              <h3 className="text-2xl font-semibold text-center font-headline">AI-Generated Ideas</h3>
                              {generatedIdeas.ideas.map((idea, index) => (
                                  <Card key={index} className="shadow-md bg-background/50">
                                      <CardHeader>
                                          <CardTitle className="flex items-center gap-2 text-xl"><Lightbulb className="text-accent" /> {idea.ideaName}</CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-4">
                                          <p className="text-muted-foreground">{idea.description}</p>
                                          <div>
                                              <p className="font-semibold">Includes:</p>
                                              <ul className="list-disc list-inside text-muted-foreground">
                                                  {idea.items.map((item, i) => <li key={i}>{item}</li>)}
                                              </ul>
                                          </div>
                                          <p className="text-sm bg-background/50 p-3 rounded-md border border-border">
                                              <span className="font-bold">Profitability Note:</span> {idea.reasoning}
                                          </p>
                                          <div className="flex justify-between items-center bg-background p-3 rounded-md border">
                                              <span className="font-semibold">Suggested Price:</span>
                                              <span className="text-xl font-bold text-primary">₹{idea.suggestedPrice}</span>
                                          </div>
                                      </CardContent>
                                      <CardFooter>
                                          <Button
                                              type="button"
                                              className="w-full"
                                              onClick={() => {
                                                  const ideaDetails = `Chosen AI Idea: ${idea.ideaName}\n\nDescription: ${idea.description}\n\nItems:\n- ${idea.items.join('\n- ')}\n\nSuggested Price: ₹${idea.suggestedPrice}`;
                                                  form.setValue('details', ideaDetails);
                                                  toast({ title: "Idea copied to details!", description: "The selected idea has been added to the 'details' field above." });
                                              }}
                                          >
                                              Use This Idea
                                          </Button>
                                      </CardFooter>
                                  </Card>
                              ))}
                          </div>
                      )}
                    </div>

                    <Button type="submit" className="w-full" size="lg">Send Request</Button>
                </form>
            </Form>
        </CardContent>
      </Card>
    );
}
