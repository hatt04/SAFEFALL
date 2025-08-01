'use server';

/**
 * @fileOverview Implements the fall detection flow using IMU sensor data and a BiLSTM model.
 *
 * - processFallDetection - A function that processes IMU data to detect falls.
 * - ProcessFallDetectionInput - The input type for the processFallDetection function.
 * - ProcessFallDetectionOutput - The return type for the processFallDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProcessFallDetectionInputSchema = z.object({
  imuData: z.string().describe('IMU sensor data as a stringified array of floats.'),
});
export type ProcessFallDetectionInput = z.infer<typeof ProcessFallDetectionInputSchema>;

const ProcessFallDetectionOutputSchema = z.object({
  isFallDetected: z.boolean().describe('Whether a fall is detected or not.'),
  confidence: z.number().describe('Confidence level of the fall detection (0 to 1).'),
});
export type ProcessFallDetectionOutput = z.infer<typeof ProcessFallDetectionOutputSchema>;

export async function processFallDetection(input: ProcessFallDetectionInput): Promise<ProcessFallDetectionOutput> {
  return processFallDetectionFlow(input);
}

const fallDetectionPrompt = ai.definePrompt({
  name: 'fallDetectionPrompt',
  input: {schema: ProcessFallDetectionInputSchema},
  output: {schema: ProcessFallDetectionOutputSchema},
  prompt: `You are an AI expert in analyzing human movement data from Inertial Measurement Units (IMUs) to detect falls.

  Based on the provided IMU data, determine if a fall has occurred. Return a JSON object indicating whether a fall was detected (isFallDetected: true/false) and the confidence level (confidence: 0 to 1) of your detection.

  IMU Data: {{{imuData}}}

  Consider these factors:
  - Sudden changes in acceleration or orientation.
  - Impact forces.
  - Lack of movement after a potential fall.
  - Unusual body positions.

  Example Output (Fall Detected):
  {
    "isFallDetected": true,
    "confidence": 0.95
  }

  Example Output (No Fall Detected):
  {
    "isFallDetected": false,
    "confidence": 0.1
  }`,
});

const processFallDetectionFlow = ai.defineFlow(
  {
    name: 'processFallDetectionFlow',
    inputSchema: ProcessFallDetectionInputSchema,
    outputSchema: ProcessFallDetectionOutputSchema,
  },
  async input => {
    const {output} = await fallDetectionPrompt(input);
    return output!;
  }
);
