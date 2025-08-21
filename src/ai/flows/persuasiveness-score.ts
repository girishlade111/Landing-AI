'use server';

/**
 * @fileOverview Provides a persuasiveness score for a landing page based on best practices.
 *
 * - persuasivenessScore - A function that returns the persuasiveness score for the landing page.
 * - PersuasivenessScoreInput - The input type for the persuasivenessScore function.
 * - PersuasivenessScoreOutput - The return type for the persuasivenessScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersuasivenessScoreInputSchema = z.object({
  heroHeadline: z.string().describe('The main headline of the landing page hero section.'),
  heroSubheadline: z.string().describe('The subheadline of the landing page hero section.'),
  primaryCtaText: z.string().describe('The text of the primary call-to-action button.'),
  featureDescriptions: z
    .array(z.string())
    .describe('Descriptions of the key features and benefits of the product.'),
  trustSignals: z.string().describe('A description of the trust signals present on the page.'),
});
export type PersuasivenessScoreInput = z.infer<typeof PersuasivenessScoreInputSchema>;

const PersuasivenessScoreOutputSchema = z.object({
  overallScore: z
    .number()
    .describe('An overall persuasiveness score for the landing page (0-100).'),
  clarityScore: z.number().describe('A score for the clarity of the landing page (0-100).'),
  ctaEffectivenessScore: z
    .number()
    .describe('A score for the effectiveness of the call to action (0-100).'),
  insights: z.string().describe('Insights and recommendations for improving the persuasiveness of the page.'),
});
export type PersuasivenessScoreOutput = z.infer<typeof PersuasivenessScoreOutputSchema>;

export async function persuasivenessScore(input: PersuasivenessScoreInput): Promise<PersuasivenessScoreOutput> {
  return persuasivenessScoreFlow(input);
}

const prompt = ai.definePrompt({
  name: 'persuasivenessScorePrompt',
  input: {schema: PersuasivenessScoreInputSchema},
  output: {schema: PersuasivenessScoreOutputSchema},
  prompt: `You are an expert in landing page optimization and conversion rate optimization.

You will analyze the provided landing page elements and provide a persuasiveness score based on best practices.

Consider the following elements:

Hero Headline: {{{heroHeadline}}}
Hero Subheadline: {{{heroSubheadline}}}
Primary CTA Text: {{{primaryCtaText}}}
Feature Descriptions: {{#each featureDescriptions}}{{{this}}}\n{{/each}}
Trust Signals: {{{trustSignals}}}

Evaluate the landing page based on the following dimensions:

*   Clarity: How clear and easy to understand is the value proposition? (0-100)
*   CTA Effectiveness: How compelling and persuasive is the call to action? (0-100)

Provide an overall persuasiveness score (0-100) and insights with recommendations for improvement.

Output the results in JSON format using the following schema, with the schema descriptions:
${JSON.stringify(PersuasivenessScoreOutputSchema.shape, null, 2)}`,
});

const persuasivenessScoreFlow = ai.defineFlow(
  {
    name: 'persuasivenessScoreFlow',
    inputSchema: PersuasivenessScoreInputSchema,
    outputSchema: PersuasivenessScoreOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
