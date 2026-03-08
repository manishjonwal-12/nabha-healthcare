'use server';
/**
 * @fileOverview This file implements a Genkit flow for AI-assisted prescription drafting.
 *
 * - doctorAIAssistedPrescription - A function that generates an AI-suggested prescription draft based on consultation notes.
 * - DoctorAIAssistedPrescriptionInput - The input type for the doctorAIAssistedPrescription function.
 * - DoctorAIAssistedPrescriptionOutput - The return type for the doctorAIAssistedPrescription function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DoctorAIAssistedPrescriptionInputSchema = z.object({
  consultationNotes: z
    .string()
    .describe(
      'Detailed notes from a medical consultation, including patient symptoms, diagnosis, and treatment plan considerations.'
    ),
});
export type DoctorAIAssistedPrescriptionInput = z.infer<
  typeof DoctorAIAssistedPrescriptionInputSchema
>;

const DoctorAIAssistedPrescriptionOutputSchema = z.object({
  prescriptionDraft: z
    .string()
    .describe(
      'An AI-generated draft of a medical prescription, including medication names, dosages, frequency, and duration, based on the consultation notes. This draft requires doctor review and final approval.'
    ),
});
export type DoctorAIAssistedPrescriptionOutput = z.infer<
  typeof DoctorAIAssistedPrescriptionOutputSchema
>;

export async function doctorAIAssistedPrescription(
  input: DoctorAIAssistedPrescriptionInput
): Promise<DoctorAIAssistedPrescriptionOutput> {
  return doctorAIAssistedPrescriptionFlow(input);
}

const doctorAIAssistedPrescriptionPrompt = ai.definePrompt({
  name: 'doctorAIAssistedPrescriptionPrompt',
  input: { schema: DoctorAIAssistedPrescriptionInputSchema },
  output: { schema: DoctorAIAssistedPrescriptionOutputSchema },
  prompt: `You are an AI assistant designed to help doctors draft medical prescriptions. Your task is to analyze the provided consultation notes and generate a comprehensive prescription draft.

The prescription draft should include:
- Medication names
- Dosages
- Frequency of administration
- Duration of treatment
- Any specific instructions or warnings

Ensure the draft is clear, concise, and medically appropriate based on the notes. Remember, this is a draft and will be reviewed and approved by a doctor.

Consultation Notes: {{{consultationNotes}}}`,
});

const doctorAIAssistedPrescriptionFlow = ai.defineFlow(
  {
    name: 'doctorAIAssistedPrescriptionFlow',
    inputSchema: DoctorAIAssistedPrescriptionInputSchema,
    outputSchema: DoctorAIAssistedPrescriptionOutputSchema,
  },
  async (input) => {
    const { output } = await doctorAIAssistedPrescriptionPrompt(input);
    return output!;
  }
);
