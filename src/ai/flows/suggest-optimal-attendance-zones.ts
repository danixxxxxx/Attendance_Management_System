'use server';

/**
 * @fileOverview Suggests optimal attendance zones based on user location data.
 *
 * - suggestOptimalAttendanceZones - A function that suggests optimal attendance zones.
 * - SuggestOptimalAttendanceZonesInput - The input type for the suggestOptimalAttendanceZones function.
 * - SuggestOptimalAttendanceZonesOutput - The return type for the suggestOptimalAttendanceZones function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOptimalAttendanceZonesInputSchema = z.object({
  userLocations: z.array(
    z.object({
      latitude: z.number().describe('The latitude of the user.'),
      longitude: z.number().describe('The longitude of the user.'),
      userId: z.string().describe('The unique identifier of the user.'),
    })
  ).describe('A list of user locations.'),
  desiredNumberOfZones: z.number().describe('The desired number of attendance zones.'),
});
export type SuggestOptimalAttendanceZonesInput = z.infer<typeof SuggestOptimalAttendanceZonesInputSchema>;

const SuggestOptimalAttendanceZonesOutputSchema = z.object({
  suggestedZones: z.array(
    z.object({
      centerLatitude: z.number().describe('The latitude of the zone center.'),
      centerLongitude: z.number().describe('The longitude of the zone center.'),
      radius: z.number().describe('The radius of the zone in meters.'),
      users: z.array(z.string()).describe('The user IDs within this zone.'),
    })
  ).describe('A list of suggested attendance zones.'),
});
export type SuggestOptimalAttendanceZonesOutput = z.infer<typeof SuggestOptimalAttendanceZonesOutputSchema>;

export async function suggestOptimalAttendanceZones(input: SuggestOptimalAttendanceZonesInput): Promise<SuggestOptimalAttendanceZonesOutput> {
  return suggestOptimalAttendanceZonesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalAttendanceZonesPrompt',
  input: {schema: SuggestOptimalAttendanceZonesInputSchema},
  output: {schema: SuggestOptimalAttendanceZonesOutputSchema},
  prompt: `You are an expert in spatial data analysis and attendance management.
  Given a list of user locations, you will suggest optimal attendance zones.
  Each zone should have a center (latitude and longitude), a radius in meters, and a list of user IDs within the zone.

  User Locations:
  {{#each userLocations}}
  - User ID: {{this.userId}}, Latitude: {{this.latitude}}, Longitude: {{this.longitude}}
  {{/each}}

  Desired Number of Zones: {{desiredNumberOfZones}}

  Suggest the optimal attendance zones:
  The response must be valid JSON that matches the following schema:
  ${JSON.stringify(SuggestOptimalAttendanceZonesOutputSchema.shape, null, 2)}`,
});

const suggestOptimalAttendanceZonesFlow = ai.defineFlow(
  {
    name: 'suggestOptimalAttendanceZonesFlow',
    inputSchema: SuggestOptimalAttendanceZonesInputSchema,
    outputSchema: SuggestOptimalAttendanceZonesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
