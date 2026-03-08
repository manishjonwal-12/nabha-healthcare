'use server';
/**
 * @fileOverview An AI agent for analyzing patient symptoms, generating a summary,
 * and assigning a risk score.
 *
 * - patientAISymptomAnalysis - A function that handles the symptom analysis process.
 * - PatientAISymptomAnalysisInput - The input type for the patientAISymptomAnalysis function.
 * - PatientAISymptomAnalysisOutput - The return type for the patientAISymptomAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const PatientAISymptomAnalysisInputSchema = z.object({
  symptomsText: z
    .string()
    .describe('The patient\'s reported symptoms, either typed or transcribed from voice.'),
  medicalHistory: z
    .string()
    .optional()
    .describe('Brief patient medical history for context.'),
  allergies: z
    .string()
    .optional()
    .describe('Known patient allergies for context.'),
});
export type PatientAISymptomAnalysisInput = z.infer<
  typeof PatientAISymptomAnalysisInputSchema
>;

// Output Schema
const PatientAISymptomAnalysisOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the patient\'s reported symptoms.'),
  riskScore: z
    .enum(['Low', 'Medium', 'Critical'])
    .describe('An assessment of the severity of the symptoms, categorized as Low, Medium, or Critical.'),
});
export type PatientAISymptomAnalysisOutput = z.infer<
  typeof PatientAISymptomAnalysisOutputSchema
>;

// Wrapper function to call the Genkit flow
export async function patientAISymptomAnalysis(
  input: PatientAISymptomAnalysisInput
): Promise<PatientAISymptomAnalysisOutput> {
  return patientAISymptomAnalysisFlow(input);
}

// Define the prompt
const patientAISymptomAnalysisPrompt = ai.definePrompt({
  name: 'patientAISymptomAnalysisPrompt',
  input: {schema: PatientAISymptomAnalysisInputSchema},
  output: {schema: PatientAISymptomAnalysisOutputSchema},
  prompt: `You are a highly skilled medical AI assistant tasked with analyzing patient symptoms.
Your goal is to provide a concise summary of the symptoms and assign a risk score based on the severity of the reported issues.

Consider the following patient information:

Symptoms: {{{symptomsText}}}

{{#if medicalHistory}}
Medical History: {{{medicalHistory}}}
{{/if}}

{{#if allergies}}
Allergies: {{{allergies}}}
{{/if}}

Based on the provided symptoms and any additional context, please:
1. Summarize the patient's condition clearly and concisely.
2. Assign a risk score: 'Low', 'Medium', or 'Critical'.
   - 'Low' for minor, non-urgent issues.
   - 'Medium' for conditions that warrant attention but are not immediately life-threatening.
   - 'Critical' for severe, potentially life-threatening conditions requiring immediate medical attention.

Return the output in the specified JSON format.`,
});

// Define the Genkit flow
const patientAISymptomAnalysisFlow = ai.defineFlow(
  {
    name: 'patientAISymptomAnalysisFlow',
    inputSchema: PatientAISymptomAnalysisInputSchema,
    outputSchema: PatientAISymptomAnalysisOutputSchema,
  },
  async input => {
    const {output} = await patientAISymptomAnalysisPrompt(input);
    if (!output) {
      throw new Error('Failed to generate symptom analysis output.');
    }
    return output;
  }
);
