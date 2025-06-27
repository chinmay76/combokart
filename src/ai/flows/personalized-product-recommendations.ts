
// src/ai/flows/personalized-product-recommendations.ts
'use server';

/**
 * @fileOverview AI-powered flow to generate personalized product recommendations based on user browsing history and preferences.
 *
 * - generatePersonalizedRecommendations - A function that generates personalized product recommendations.
 * - PersonalizedRecommendationsInput - The input type for the generatePersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the generatePersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe(
      'A description of the customer browsing history and preferences. Include specific products or categories they have viewed or purchased.'
    ),
  currentSeason: z
    .string()
    .describe(
      'The current season or festival (e.g., Rakhi, Diwali, Back-to-School) to tailor recommendations.'
    ),
  numberOfRecommendations: z
    .number()
    .default(3)
    .describe('The number of product recommendations to generate.'),
});
export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      productName: z.string().describe('The name of the recommended product.'),
      shortDescription: z
        .string()
        .describe('A brief description of the product.'),
      imageUrl: z.string().describe('URL of the product image. MUST be a placeholder from https://placehold.co, for example: "https://placehold.co/400x400.png".'),
      price: z.number().describe('The price of the product.'),
    })
  ).describe('An array of personalized product recommendations.'),
});

export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function generatePersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedProductRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedProductRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an expert eCommerce product recommendation engine specializing in seasonal festive combo kits.

  Based on the customer's browsing history and the current season, provide {{numberOfRecommendations}} personalized product recommendations.

  Browsing History: {{{browsingHistory}}}
  Current Season: {{{currentSeason}}}

  Format the output as a JSON array of product recommendations, including productName, shortDescription, imageUrl, and price.
  For the imageUrl, you MUST use a placeholder image from https://placehold.co. For example: "https://placehold.co/400x400.png". Do not use any other domain.
  `,
});

const personalizedProductRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedProductRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
