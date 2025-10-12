// screens/HomeScreen.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import * as Location from 'expo-location';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Button,
    FlatList,
    Switch,
    Text,
    TextInput,
    View,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { getNearbyRestaurants, searchRestaurants } from '../services/PlacesAPI';

export default function HomeScreen({ navigation }: any) {
  const [location, setLocation] = useState<any>(null);
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Filters
  const [minRating, setMinRating] = useState(0);
  const [openNow, setOpenNow] = useState(false);
  const [priceLevel, setPriceLevel] = useState<null | number>(null);

  const [mapRegion, setMapRegion] = useState<any>(null);
  const mapRef = useRef<MapView>(null);

  // AsyncStorage helpers
  const saveToCache = async (data: any[]) => {
    try {
      await AsyncStorage.setItem('@cached_restaurants', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving cache:', error);
    }
  };

  const loadFromCache = async () => {
    try {
      const cached = await AsyncStorage.getItem('@cached_restaurants');
      if (cached) {
        const parsed = JSON.parse(cached);
        setRestaurants(parsed);
        if (parsed.length > 0) {
          const first = parsed[0].geometry.location;
          setMapRegion({
            latitude: first.lat,
            longitude: first.lng,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          });
        }
      }
    } catch (error) {
      console.error('Error loading cache:', error);
    }
  };

  // Initial load: nearby restaurants
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
      setMapRegion({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      });

      setLoading(true);
      try {
        const nearby = await getNearbyRestaurants(loc.coords.latitude, loc.coords.longitude);
        setRestaurants(nearby);
        await saveToCache(nearby);
      } catch (error) {
        console.warn('Failed to fetch nearby restaurants. Loading cached data...');
        await loadFromCache();
      }
      setLoading(false);
    })();
  }, []);

  // Global search function
  const handleSearch = async () => {
    setLoading(true);
    try {
      let results = [];
      if (!searchQuery) {
        if (location) {
          results = await getNearbyRestaurants(location.latitude, location.longitude);
          setMapRegion({
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          });
        }
      } else {
        results = await searchRestaurants(searchQuery);
        if (results.length > 0) {
          const first = results[0].geometry.location;
          setMapRegion({
            latitude: first.lat,
            longitude: first.lng,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          });
        }
      }
      setRestaurants(results);
      await saveToCache(results);
    } catch (error) {
      console.warn('Failed to fetch search results. Loading cached data...');
      await loadFromCache();
    }
    setLoading(false);
  };

  // Apply filters
  const filteredRestaurants = restaurants.filter((r) => {
    const meetsRating = !minRating || (r.rating && r.rating >= minRating);
    const meetsOpen = !openNow || (r.opening_hours && r.opening_hours.open_now);
    const meetsPrice = priceLevel === null || r.price_level === priceLevel;
    return meetsRating && meetsOpen && meetsPrice;
  });

  // Fit map to all filtered markers
  useEffect(() => {
    if (filteredRestaurants.length && mapRef.current) {
      const coords = filteredRestaurants.map((r) => ({
        latitude: r.geometry.location.lat,
        longitude: r.geometry.location.lng,
      }));
      mapRef.current.fitToCoordinates(coords, {
        edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
        animated: true,
      });
    }
  }, [filteredRestaurants]);

  if (loading || !mapRegion) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1 }}>
      {/* Search Bar */}
      <View style={{ flexDirection: 'row', margin: 10 }}>
        <TextInput
          style={{ flex: 1, height: 40, borderColor: '#ccc', borderWidth: 1, paddingHorizontal: 10 }}
          placeholder="Search restaurants anywhere..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <Button title="Search" onPress={handleSearch} />
      </View>

      {/* Filters */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginBottom: 10 }}>
        {/* Rating Picker */}
        <Picker
          selectedValue={minRating}
          style={{ height: 40, width: 120 }}
          onValueChange={(itemValue) => setMinRating(itemValue)}
        >
          <Picker.Item label="All Ratings" value={0} />
          <Picker.Item label="≥ 3 Stars" value={3} />
          <Picker.Item label="≥ 4 Stars" value={4} />
          <Picker.Item label="≥ 4.5 Stars" value={4.5} />
        </Picker>

        {/* Price Picker */}
        <Picker
          selectedValue={priceLevel}
          style={{ height: 40, width: 100 }}
          onValueChange={(itemValue) => setPriceLevel(itemValue)}
        >
          <Picker.Item label="Any Price" value={null} />
          <Picker.Item label="$" value={1} />
          <Picker.Item label="$$" value={2} />
          <Picker.Item label="$$$" value={3} />
          <Picker.Item label="$$$$" value={4} />
        </Picker>

        {/* Open Now Switch */}
        <View style={{ alignItems: 'center' }}>
          <Text>Open Now</Text>
          <Switch value={openNow} onValueChange={(value) => setOpenNow(value)} />
        </View>
      </View>

      {/* Map */}
      <MapView
        ref={mapRef}
        style={{ width: '100%', height: 300 }}
        initialRegion={mapRegion}
      >
        {filteredRestaurants.map((rest) => (
          <Marker
            key={rest.place_id}
            coordinate={{
              latitude: rest.geometry.location.lat,
              longitude: rest.geometry.location.lng,
            }}
            title={rest.name}
            description={rest.formatted_address || rest.vicinity}
            onCalloutPress={() =>
              navigation.navigate('RestaurantDetail', { restaurant: rest })
            }
          />
        ))}
      </MapView>

      {/* List */}
      <FlatList
        data={filteredRestaurants}
        keyExtractor={(item) => item.place_id}
        renderItem={({ item }) => (
          <View style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' }}>
            <Text style={{ fontSize: 16 }}>{item.name}</Text>
            <Text style={{ color: '#555' }}>{item.formatted_address || item.vicinity}</Text>
            <Button
              title="View Details"
              onPress={() => navigation.navigate('RestaurantDetail', { restaurant: item })}
            />
          </View>
        )}
      />
    </View>
  );
}
