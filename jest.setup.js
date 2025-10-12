// jest.setup.js

import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

// Mock Expo Location
jest.mock('expo-location', () => ({
  requestForegroundPermissionsAsync: jest.fn(() => Promise.resolve({ status: 'granted' })),
  getCurrentPositionAsync: jest.fn(() =>
    Promise.resolve({
      coords: { latitude: 37.7749, longitude: -122.4194 },
    })
  ),
}));

// Mock Expo Router
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

// Mock fetch for Google Places API
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve({
        results: [
          {
            place_id: '1',
            name: 'Mock Restaurant',
            geometry: { location: { lat: 37.7749, lng: -122.4194 } },
            formatted_address: '123 Test St, San Francisco, CA',
            rating: 4.5,
            price_level: 2,
            opening_hours: { open_now: true },
          },
        ],
      }),
  })
);

// Mock browser-like globals that Expo may expect
global.TextEncoder = require('util').TextEncoder;
global.TextDecoder = require('util').TextDecoder;
global.TextDecoderStream = class {};
global.ReadableStream = class {};
global.WritableStream = class {};

// Silence act warnings (optional)
const originalError = console.error;
console.error = (...args) => {
  if (args[0].includes('act(...)')) return;
  originalError(...args);
};
