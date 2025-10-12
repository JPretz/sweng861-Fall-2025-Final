import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'FAVORITES';

export async function getFavorites() {
  try {
    const json = await AsyncStorage.getItem(FAVORITES_KEY);
    return json != null ? JSON.parse(json) : [];
  } catch (e) {
    console.error('Error reading favorites:', e);
    return [];
  }
}

export async function saveFavorite(restaurant: any) {
  try {
    const favorites = await getFavorites();
    const exists = favorites.find((r: any) => r.place_id === restaurant.place_id);
    if (!exists) {
      favorites.push(restaurant);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  } catch (e) {
    console.error('Error saving favorite:', e);
  }
}

export async function removeFavorite(place_id: string) {
  try {
    let favorites = await getFavorites();
    favorites = favorites.filter((r: any) => r.place_id !== place_id);
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (e) {
    console.error('Error removing favorite:', e);
  }
}
