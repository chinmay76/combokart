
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
      imageUrl: z.string().describe('URL of the product image. MUST be a placeholder from https://picsum.photos, using a unique seed for each image, for example: "https://picsum.photos/seed/1/400/400", "https://picsum.photos/seed/2/400/400".'),
      price: z.number().describe('The price of the product in INR.'),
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
  prompt: `You are an expert eCommerce product recommendation engine specializing in seasonal festive combo kits for an Indian market.

  Based on the customer's browsing history and the current season, provide {{numberOfRecommendations}} personalized product recommendations.

  **Instructions:**
  - Generate products relevant to the user's history and the season.
  - **Crucially, ensure the 'price' for each recommended product is realistic for this type of business and falls between ₹300 and ₹1300.**
  - For the imageUrl, you MUST use a placeholder image from https://picsum.photos, with a different seed number for each recommendation (e.g., https://picsum.photos/seed/1/400/400, https://picsum.photos/seed/2/400/400, etc.). Do not use any other domain.
  - Format the output strictly as a JSON object adhering to the schema.

  **Context:**
  - Browsing History: {{{browsingHistory}}}
  - Current Season: {{{currentSeason}}}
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
