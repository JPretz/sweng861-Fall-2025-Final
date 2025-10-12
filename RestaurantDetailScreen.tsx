// screens/RestaurantDetailScreen.tsx
import React, { useEffect, useState } from 'react';
import { Button, ScrollView, Text } from 'react-native';
import { getFavorites, removeFavorite, saveFavorite } from '../services/FavoritesService';

export default function RestaurantDetailScreen({ route }: any) {
  const { restaurant } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);

  const checkFavorite = async () => {
    const favorites = await getFavorites();
    setIsFavorite(favorites.some((r: any) => r.place_id === restaurant.place_id));
  };

  useEffect(() => {
    checkFavorite();
  }, []);

  const toggleFavorite = async () => {
    if (isFavorite) await removeFavorite(restaurant.place_id);
    else await saveFavorite(restaurant);
    checkFavorite();
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>
        {restaurant.name}
      </Text>
      <Text style={{ fontSize: 18, marginBottom: 5 }}>
        Address: {restaurant.formatted_address || restaurant.vicinity}
      </Text>
      {restaurant.rating && (
        <Text style={{ fontSize: 18, marginBottom: 5 }}>Rating: {restaurant.rating}</Text>
      )}
      {restaurant.user_ratings_total && (
        <Text style={{ fontSize: 16, marginBottom: 5 }}>
          Total Ratings: {restaurant.user_ratings_total}
        </Text>
      )}
      {restaurant.opening_hours && restaurant.opening_hours.open_now !== undefined && (
        <Text style={{ fontSize: 16, marginBottom: 5 }}>
          Open Now: {restaurant.opening_hours.open_now ? 'Yes' : 'No'}
        </Text>
      )}
      <Button
        title={isFavorite ? 'Remove from Favorites' : 'Save to Favorites'}
        onPress={toggleFavorite}
      />
    </ScrollView>
  );
}

