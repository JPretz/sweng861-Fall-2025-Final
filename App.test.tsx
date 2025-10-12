// __tests__/App.test.tsx

import { render } from '@testing-library/react-native';
import React from 'react';
import HomeScreen from '../screens/HomeScreen';

describe('App', () => {
  it('renders the HomeScreen without crashing', () => {
    const { getByPlaceholderText } = render(
      <HomeScreen navigation={{ navigate: jest.fn() }} />
    );
    expect(getByPlaceholderText('Search restaurants anywhere...')).toBeTruthy();
  });
});
