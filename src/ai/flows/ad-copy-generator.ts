'use server';

/**
 * @fileOverview A flow for generating diverse ad copy variations based on product details.
 *
 * - generateAdCopy - A function that generates ad copy variations.
 * - AdCopyInput - The input type for the generateAdCopy function.
 * - AdCopyOutput - The return type for the generateAdCopy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdCopyInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productDescription: z.string().describe('A detailed description of the product, its features, and benefits.'),
  targetAudience: z.string().describe('Description of the target audience including demographics, pain points, and goals.'),
  keyFeatures: z
    .array(z.string())
    .min(1)
    .describe('A list of key features of the product.'),
  brandTone: z
    .string()
    .describe(
      'The desired brand tone and voice (e.g., Professional & Authoritative, Friendly & Approachable, Tech-savvy & Innovative, Fun & Witty).'
    ),
  primaryCTA: z.string().describe('The primary call-to-action (e.g., Start Free Trial, Request a Demo, Buy Now).'),
  uvp: z.string().describe('The unique value proposition of the product.'),
});

export type AdCopyInput = z.infer<typeof AdCopyInputSchema>;

const AdCopyOutputSchema = z.object({
  adCopyVariations: z
    .array(z.string())
    .min(3)
    .describe('An array of diverse ad copy variations for the product.'),
});

export type AdCopyOutput = z.infer<typeof AdCopyOutputSchema>;

export async function generateAdCopy(input: AdCopyInput): Promise<AdCopyOutput> {
  return adCopyGeneratorFlow(input);
}

const adCopyPrompt = ai.definePrompt({
  name: 'adCopyPrompt',
  input: {schema: AdCopyInputSchema},
  output: {schema: AdCopyOutputSchema},
  prompt: `You are an expert marketing copywriter. Generate multiple ad copy variations based on the following product details:

Product Name: {{{productName}}}
Product Description: {{{productDescription}}}
Target Audience: {{{targetAudience}}}
Key Features: {{#each keyFeatures}}- {{{this}}}{{/each}}
Unique Value Proposition: {{{uvp}}}
Brand Tone: {{{brandTone}}}
Primary Call-to-Action: {{{primaryCTA}}}

Ensure the ad copy variations are diverse, compelling, and tailored to the target audience and brand tone. Return at least 3 variations.`,
});

const adCopyGeneratorFlow = ai.defineFlow(
  {
    name: 'adCopyGeneratorFlow',
    inputSchema: AdCopyInputSchema,
    outputSchema: AdCopyOutputSchema,
  },
  async input => {
    const {output} = await adCopyPrompt(input);
    return output!;
  }
);
