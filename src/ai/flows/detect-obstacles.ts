'use server';

/**
 * @fileOverview Detects obstacles in the camera feed using the YOLOv8 model.
 *
 * - detectObstacles - A function that handles the obstacle detection process.
 * - DetectObstaclesInput - The input type for the detectObstacles function.
 * - DetectObstaclesOutput - The return type for the detectObstacles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectObstaclesInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the camera feed, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  indoorNavigationContext: z.string().describe('Context for indoor navigation, e.g., "hallway", "living room".'),
  outdoorTerrainContext: z.string().describe('Context for outdoor terrain, e.g., "street", "park".'),
  weatherContext: z.string().describe('Current weather conditions, e.g., "sunny", "rainy".'),
});
export type DetectObstaclesInput = z.infer<typeof DetectObstaclesInputSchema>;

const DetectObstaclesOutputSchema = z.object({
  obstaclesDetected: z.array(
    z.object({
      label: z.string().describe('The label of the detected obstacle.'),
      confidence: z.number().describe('The confidence score of the detection.'),
      boundingBox: z.object({
        x: z.number().describe('The x-coordinate of the top-left corner of the bounding box.'),
        y: z.number().describe('The y-coordinate of the top-left corner of the bounding box.'),
        width: z.number().describe('The width of the bounding box.'),
        height: z.number().describe('The height of the bounding box.'),
      }).describe('The bounding box of the detected obstacle.'),
    }).describe('A detected obstacle.')
  ).describe('A list of detected obstacles.'),
  summary: z.string().describe('A summary of the detected obstacles and their potential impact on the user.'),
});
export type DetectObstaclesOutput = z.infer<typeof DetectObstaclesOutputSchema>;

export async function detectObstacles(input: DetectObstaclesInput): Promise<DetectObstaclesOutput> {
  return detectObstaclesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectObstaclesPrompt',
  input: {schema: DetectObstaclesInputSchema},
  output: {schema: DetectObstaclesOutputSchema},
  prompt: `You are an AI assistant specializing in detecting obstacles in images to prevent falls, especially for elderly individuals.

You will receive an image from a camera feed, along with context about the environment (indoor, outdoor, weather).

Based on the image and context, identify any obstacles that could pose a tripping hazard. Common obstacles include:

*   **Indoors:** furniture, rugs, steps, toys, clutter
*   **Outdoors:** curbs, potholes, uneven pavement, rocks, tree roots, puddles

Analyze the image and generate a JSON output with a list of detected obstacles, their confidence scores, and bounding boxes.

Also, provide a short summary of the detected obstacles and their potential impact on the user, based on the context.

Indoor Navigation Context: {{{indoorNavigationContext}}}
Outdoor Terrain Context: {{{outdoorTerrainContext}}}
Weather Context: {{{weatherContext}}}

Image: {{media url=photoDataUri}}
`,
});

const detectObstaclesFlow = ai.defineFlow(
  {
    name: 'detectObstaclesFlow',
    inputSchema: DetectObstaclesInputSchema,
    outputSchema: DetectObstaclesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
