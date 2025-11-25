'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  AdvancedMarker,
  APIProvider,
  Map,
  Pin,
  Circle
} from '@vis.gl/react-google-maps';
import { Loader, Wand2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getZoneSuggestions } from './actions';
import type { SuggestOptimalAttendanceZonesOutput } from '@/ai/flows/suggest-optimal-attendance-zones';

const formSchema = z.object({
  desiredNumberOfZones: z.coerce.number().int().min(1, 'Must be at least 1').max(10, 'Cannot exceed 10'),
});

type ZonesClientProps = {
  apiKey: string;
  userLocations: { userId: string; latitude: number; longitude: number }[];
};

export default function ZonesClient({ apiKey, userLocations }: ZonesClientProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [suggestedZones, setSuggestedZones] = useState<SuggestOptimalAttendanceZonesOutput['suggestedZones']>([]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      desiredNumberOfZones: 3,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setSuggestedZones([]);
    
    const result = await getZoneSuggestions({
      userLocations,
      desiredNumberOfZones: values.desiredNumberOfZones,
    });

    setLoading(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    } else if (result.data) {
      setSuggestedZones(result.data.suggestedZones);
      toast({
        title: 'Success!',
        description: `Successfully generated ${result.data.suggestedZones.length} zone suggestions.`,
      });
    }
  }

  // Calculate the center of all user locations to center the map
  const centerPosition = userLocations.reduce(
    (acc, loc) => {
      acc.lat += loc.latitude;
      acc.lng += loc.longitude;
      return acc;
    },
    { lat: 0, lng: 0 }
  );
  centerPosition.lat /= userLocations.length;
  centerPosition.lng /= userLocations.length;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card className="h-[70vh]">
          <APIProvider apiKey={apiKey}>
            <Map
              defaultCenter={centerPosition}
              defaultZoom={13}
              mapId="geoattend-map"
              className="rounded-lg"
            >
              {userLocations.map((loc) => (
                <AdvancedMarker
                  key={loc.userId}
                  position={{ lat: loc.latitude, lng: loc.longitude }}
                >
                  <Pin
                    background={'hsl(var(--primary))'}
                    glyphColor={'hsl(var(--primary-foreground))'}
                    borderColor={'hsl(var(--primary))'}
                  />
                </AdvancedMarker>
              ))}
               {suggestedZones.map((zone, index) => (
                <Circle
                  key={index}
                  center={{ lat: zone.centerLatitude, lng: zone.centerLongitude }}
                  radius={zone.radius}
                  strokeColor="hsl(var(--accent))"
                  strokeOpacity={0.8}
                  strokeWeight={2}
                  fillColor="hsl(var(--accent))"
                  fillOpacity={0.2}
                />
              ))}
              {suggestedZones.map((zone, index) => (
                 <AdvancedMarker
                  key={`center-${index}`}
                  position={{ lat: zone.centerLatitude, lng: zone.centerLongitude }}
                 >
                    <div className="flex items-center justify-center h-6 w-6 bg-accent rounded-full border-2 border-white shadow-md">
                      <Wand2 className="h-3 w-3 text-accent-foreground" />
                    </div>
                 </AdvancedMarker>
              ))}

            </Map>
          </APIProvider>
        </Card>
      </div>

      <div>
        <Card>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Suggest Attendance Zones</CardTitle>
                <CardDescription>
                  Use AI to suggest optimal attendance zones based on user locations.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="desiredNumberOfZones"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Desired Number of Zones</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 3" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? (
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                  )}
                  Generate Suggestions
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
}
