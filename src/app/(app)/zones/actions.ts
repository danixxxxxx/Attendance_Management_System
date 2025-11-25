'use server';

import { suggestOptimalAttendanceZones } from '@/ai/flows/suggest-optimal-attendance-zones';
import type { SuggestOptimalAttendanceZonesInput, SuggestOptimalAttendanceZonesOutput } from '@/ai/flows/suggest-optimal-attendance-zones';

export async function getZoneSuggestions(
  input: SuggestOptimalAttendanceZonesInput
): Promise<{ data?: SuggestOptimalAttendanceZonesOutput; error?: string }> {
  try {
    const result = await suggestOptimalAttendanceZones(input);
    return { data: result };
  } catch (e: any) {
    console.error('Error getting zone suggestions:', e);
    return { error: e.message || 'Failed to generate zone suggestions.' };
  }
}
