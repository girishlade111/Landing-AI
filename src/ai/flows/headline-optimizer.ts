'use server';
/**
 * @fileOverview Generates multiple headline variations for a landing page based on a product description.
 *
 * - generateHeadlineVariations - A function that generates headline variations.
 * - HeadlineOptimizerInput - The input type for the generateHeadlineVariations function.
 * - HeadlineOptimizerOutput - The return type for the generateHeadlineVariations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HeadlineOptimizerInputSchema = z.object({
  productDescription: z
    .string()
    .describe('A detailed description of the product or service.'),
});
export type HeadlineOptimizerInput = z.infer<typeof HeadlineOptimizerInputSchema>;

const HeadlineOptimizerOutputSchema = z.object({
  headlineVariations: z
    .array(z.string())
    .describe('An array of generated headline variations.'),
});
export type HeadlineOptimizerOutput = z.infer<typeof HeadlineOptimizerOutputSchema>;

export async function generateHeadlineVariations(
  input: HeadlineOptimizerInput
): Promise<HeadlineOptimizerOutput> {
  return headlineOptimizerFlow(input);
}

const headlineOptimizerPrompt = ai.definePrompt({
  name: 'headlineOptimizerPrompt',
  input: {schema: HeadlineOptimizerInputSchema},
  output: {schema: HeadlineOptimizerOutputSchema},
  prompt: `You are an expert copywriter specializing in creating high-converting headlines.
  Generate 5 different headline variations for the following product description:
  {{productDescription}}

  Each headline should be concise, attention-grabbing, and clearly communicate the product's value proposition.
  Format the output as a JSON array of strings.
  `,
});

const headlineOptimizerFlow = ai.defineFlow(
  {
    name: 'headlineOptimizerFlow',
    inputSchema: HeadlineOptimizerInputSchema,
    outputSchema: HeadlineOptimizerOutputSchema,
  },
  async input => {
    const {output} = await headlineOptimizerPrompt(input);
    return output!;
  }
);
