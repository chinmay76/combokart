'use server';
/**
 * @fileOverview AI-powered flow to generate custom gift kit ideas for ComboKart.
 *
 * - generateCustomGiftIdeas - A function that generates profitable gift kit ideas.
 * - CustomGiftInput - The input type for the generateCustomGiftIdeas function.
 * - CustomGiftOutput - The return type for the generateCustomGiftIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomGiftInputSchema = z.object({
  occasion: z.string().describe('The occasion for the custom gift (e.g., Birthday, Corporate Gifting).'),
  quantity: z.number().describe('The number of kits required.'),
  budgetPerKit: z.number().describe('The customer\'s budget per kit in INR.'),
  details: z.string().optional().describe('Any additional details or preferences from the customer.'),
});
export type CustomGiftInput = z.infer<typeof CustomGiftInputSchema>;

const CustomGiftOutputSchema = z.object({
  ideas: z.array(
    z.object({
      ideaName: z.string().describe('A creative and catchy name for the gift kit idea.'),
      description: z.string().describe('A brief, appealing description of the kit.'),
      items: z.array(z.string()).describe('A list of specific items to include in the kit.'),
      estimatedCost: z.number().describe('The estimated cost for the business to assemble this kit. This is NOT for the customer.'),
      suggestedPrice: z.number().describe('The suggested selling price to the customer, which should be within their budget.'),
      internalNotes: z.string().describe('Internal-facing notes FOR THE BUSINESS OWNER ONLY. Explain the profit rationale (cost vs. price) and sourcing ideas. This is not for the customer.'),
    })
  ).describe('An array of 2-3 custom gift ideas.'),
});
export type CustomGiftOutput = z.infer<typeof CustomGiftOutputSchema>;

export async function generateCustomGiftIdeas(
  input: CustomGiftInput
): Promise<CustomGiftOutput> {
  return customGiftGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customGiftGeneratorPrompt',
  input: {schema: CustomGiftInputSchema},
  output: {schema: CustomGiftOutputSchema},
  prompt: `You are a product sourcing and kitting expert for a small, home-based business in Mumbai called ComboKart. We specialize in creating beautiful, handmade combo kits for various festivals and occasions.

Your task is to generate 2-3 creative and profitable custom gift kit ideas based on a customer's request.

**Business Context:**
- We are based in Mumbai, India.
- We focus on handmade, personal touches.
- Profitability is key. We aim for a profit margin of at least 30-40%.
- The final suggested price for the customer MUST NOT exceed their stated budget per kit.
- The estimated cost to create the kit should be significantly lower than the customer's budget. A good target for our cost is 60-70% of the customer's budget. This cost is for internal calculation and must not be shown to the customer.

**Customer Request:**
- Occasion: {{{occasion}}}
- Quantity: {{{quantity}}}
- Budget per Kit: ₹{{{budgetPerKit}}}
- Customer Notes: {{{details}}}

**Instructions:**
1.  Generate 2-3 distinct and creative ideas for a combo kit that fits the customer's request.
2.  For each idea, provide a catchy name, a customer-facing description, and a list of items to include.
3.  For each idea, calculate an 'estimatedCost' (our internal cost to make the kit) and a 'suggestedPrice' (what we'll charge the customer).
4.  The 'suggestedPrice' must be less than or equal to the customer's 'budgetPerKit'.
5.  The 'estimatedCost' should be calculated to ensure a healthy profit margin (aim for our cost to be 60-70% of the customer's budget).
6.  Provide 'internalNotes' for each idea. THIS IS FOR THE BUSINESS OWNER ONLY AND MUST NOT BE SHOWN TO THE CUSTOMER. These notes should explain the profitability (e.g., "Cost is ₹300, selling at ₹499 for a ~40% margin") and suggest why the items are a smart, cost-effective choice.
7.  Think about sourcing items locally in Mumbai to keep costs down. Suggest items that are generally affordable but look premium when packaged well.
8.  Format the output as a JSON object that strictly adheres to the output schema. Do not include any fields not in the schema.`,
});

const customGiftGeneratorFlow = ai.defineFlow(
  {
    name: 'customGiftGeneratorFlow',
    inputSchema: CustomGiftInputSchema,
    outputSchema: CustomGiftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
