import ZonesClient from './zones-client';
import { users } from '@/lib/data';

export default function ZonesPage() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-center text-muted-foreground">
          Google Maps API key is not configured. Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your environment variables.
        </p>
      </div>
    );
  }

  const userLocations = users.map(user => ({
    userId: user.id,
    latitude: user.location.lat,
    longitude: user.location.lng,
  }));

  return <ZonesClient apiKey={apiKey} userLocations={userLocations} />;
}
