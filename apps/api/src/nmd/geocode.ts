/**
 * Server-side geocoding, done once per write so clients never geocode.
 * Uses Google Geocoding when GOOGLE_GEOCODING_KEY is set; otherwise returns null
 * and the app falls back to geocoding the address itself.
 */
export interface Geocoder {
  (address: string): Promise<{ lat: number; lng: number } | null>;
}

export const googleGeocoder: Geocoder = async (address) => {
  const key = process.env.GOOGLE_GEOCODING_KEY;
  if (!key || !address.trim()) return null;
  try {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${key}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(2500) });
    if (!res.ok) return null;
    const body = (await res.json()) as { results?: { geometry: { location: { lat: number; lng: number } } }[] };
    return body.results?.[0]?.geometry.location ?? null;
  } catch {
    return null; // never block a write on geocoding
  }
};
