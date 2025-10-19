'use server';

/**
 * @fileOverview AI-powered tag suggestion for uploaded documents.
 *
 * - suggestDocumentTags - A function that suggests relevant tags for a given document.
 * - SuggestDocumentTagsInput - The input type for the suggestDocumentTags function.
 * - SuggestDocumentTagsOutput - The return type for the suggestDocumentTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDocumentTagsInputSchema = z.object({
  documentContent: z
    .string()
    .describe('The text content of the document for which tags are to be suggested.'),
});

export type SuggestDocumentTagsInput = z.infer<typeof SuggestDocumentTagsInputSchema>;

const SuggestDocumentTagsOutputSchema = z.object({
  tags: z
    .array(z.string())
    .describe('An array of suggested tags for the document content.'),
});

export type SuggestDocumentTagsOutput = z.infer<typeof SuggestDocumentTagsOutputSchema>;

export async function suggestDocumentTags(input: SuggestDocumentTagsInput): Promise<SuggestDocumentTagsOutput> {
  return suggestDocumentTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDocumentTagsPrompt',
  input: {schema: SuggestDocumentTagsInputSchema},
  output: {schema: SuggestDocumentTagsOutputSchema},
  prompt: `You are an expert in suggesting relevant tags for documents.

  Given the content of the document, suggest a list of tags that would improve its discoverability.
  The tags should be relevant to the content and be useful for users searching for similar documents.
  Return only the suggested tags, each tag should be no more than 3 words long.

  Document Content: {{{documentContent}}}`,
});

const suggestDocumentTagsFlow = ai.defineFlow(
  {
    name: 'suggestDocumentTagsFlow',
    inputSchema: SuggestDocumentTagsInputSchema,
    outputSchema: SuggestDocumentTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
