import React, { useEffect, useState } from 'react';
import { Button, FlatList, Text, View } from 'react-native';
import { getFavorites, removeFavorite } from '../services/FavoritesService';

export default function FavoritesScreen({ navigation }: any) {
  const [favorites, setFavorites] = useState<any[]>([]);

  const loadFavorites = async () => {
    const data = await getFavorites();
    setFavorites(data);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadFavorites);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>My Favorites:</Text>
      {favorites.length === 0 ? (
        <Text>No favorites yet.</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.place_id}
          renderItem={({ item }) => (
            <View style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' }}>
              <Text style={{ fontSize: 16 }}>{item.name}</Text>
              <Text style={{ color: '#555' }}>{item.vicinity}</Text>
              <Button
                title="Remove"
                onPress={async () => {
                  await removeFavorite(item.place_id);
                  loadFavorites();
                }}
              />
            </View>
          )}
        />
      )}
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}
