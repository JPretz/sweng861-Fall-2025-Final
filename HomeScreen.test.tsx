// __tests__/HomeScreen.test.tsx

import { fireEvent, render, waitFor } from '@testing-library/react-native';
import React from 'react';
import HomeScreen from '../screens/HomeScreen';

describe('HomeScreen', () => {
  it('renders search input and loads mock restaurants', async () => {
    const { getByPlaceholderText, getByText } = render(
      <HomeScreen navigation={{ navigate: jest.fn() }} />
    );

    // Check the search input exists
    expect(getByPlaceholderText('Search restaurants anywhere...')).toBeTruthy();

    // Wait for restaurants to load from mocked fetch
    await waitFor(() => {
      expect(getByText('Mock Restaurant')).toBeTruthy();
      expect(getByText('123 Test St, San Francisco, CA')).toBeTruthy();
    });
  });

  it('filters restaurants based on open now switch', async () => {
    const { getByText, getByTestId } = render(
      <HomeScreen navigation={{ navigate: jest.fn() }} />
    );

    // Wait for initial load
    await waitFor(() => getByText('Mock Restaurant'));

    // Toggle Open Now switch
    const openNowSwitch = getByText('Open Now').parent?.findByType('Switch');
    if (openNowSwitch) fireEvent(openNowSwitch, 'valueChange', false);

    // After filtering, the restaurant should disappear
    await waitFor(() => {
      expect(() => getByText('Mock Restaurant')).toThrow();
    });
  });

  it('searches restaurants by query', async () => {
    const { getByPlaceholderText, getByText } = render(
      <HomeScreen navigation={{ navigate: jest.fn() }} />
    );

    const input = getByPlaceholderText('Search restaurants anywhere...');
    fireEvent.changeText(input, 'Sushi');

    const searchButton = getByText('Search');
    fireEvent.press(searchButton);

    await waitFor(() => {
      expect(getByText('Mock Restaurant')).toBeTruthy();
    });
  });
});
