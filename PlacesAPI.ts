import { GOOGLE_PLACES_API_KEY } from '../config/apiKeys';

// Existing nearby search function remains
export async function getNearbyRestaurants(lat: number, lon: number) {
  const radius = 1500;
  const type = 'restaurant';
  const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lon}&radius=${radius}&type=${type}&key=${GOOGLE_PLACES_API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching nearby restaurants:', error);
    return [];
  }
}

// New function: Text search globally
export async function searchRestaurants(query: string) {
  if (!query) return [];
  const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(
    query
  )}&type=restaurant&key=${GOOGLE_PLACES_API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error searching restaurants:', error);
    return [];
  }
}
