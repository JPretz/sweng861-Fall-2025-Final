# Restaurant Finder Mobile Application

A lightweight, cross-platform mobile application for discovering restaurants nearby. Built with **React Native + Expo**, this app fetches nearby restaurants using the Google Places API, allows users to save favorites locally, and provides a minimalist, intuitive interface.  

---

## **Table of Contents**

1. [Project Overview](#project-overview)  
2. [Features](#features)  
3. [Tech Stack](#tech-stack)  
4. [Setup & Installation](#setup--installation)  
5. [Usage](#usage)  
6. [Folder Structure](#folder-structure)  
7. [Future Extensions](#future-extensions)  
8. [License](#license)  

---

## **Project Overview**

When visiting unfamiliar areas, finding quality restaurants quickly can be challenging. Existing apps often overwhelm users with ads, promotions, or cluttered interfaces.  

This app provides:  
- Geolocation-based restaurant suggestions  
- Minimalist UI for browsing via list and map views  
- Favorites saved locally for easy access  

---

## **Features**

- Detect current location and fetch nearby restaurants  
- Display restaurants in list view (and later map view)  
- Save favorites locally using AsyncStorage  
- Navigate between Home and Favorites screens  
- Open-source and easy to extend  

---

## **Tech Stack**

- **Frontend:** React Native + Expo  
- **API:** Google Places API  
- **Storage:** AsyncStorage (local favorites)  
- **Navigation:** React Navigation (stack navigator)  

---

## **Setup & Installation**

> **Prerequisite:** Use **Node.js v18.x or 20.x**. Node 22+ may cause errors with Expo.  
> Setup & Installation
Prerequisites

Node.js v18.x or v20.x (Node 22+ may cause errors with Expo)

npm >= 9.x

Expo CLI: npm install -g expo-cli

Android Studio or Xcode for emulators (optional)

Steps:
1. **Clone the repository**  
```bash
git clone [https://github.com/JPretz/sweng861-Fall-2025-Final/edit/main/README.md]
cd restaurant-finder
2. **Install dependencies**

npm install


3. Set up Google Places API key

Create a .env file in the root of the project:

GOOGLE_PLACES_API_KEY=your_api_key_here


4. Start the Expo development server

npm start


5. Open on your device

Scan the QR code using Expo Go (iOS/Android)

Or press a for Android emulator, i for iOS simulator
-----------------------------------------------------------------------------------------------------
Usage

1. Home Screen:

Detects your current location automatically

Displays nearby restaurants in a list or map view

2. Search & Filters:

Search by keyword

Filter by rating, price, or open status

4 Favorites:

Tap the heart icon to save a restaurant locally

View saved favorites in the Favorites tab
--------------------------------------------------------------------------------------
restaurant-finder/
├─ __tests__/           # Jest tests for components & screens
├─ assets/              # Images, icons, fonts
├─ components/          # Reusable UI components
├─ screens/             # App screens (HomeScreen, FavoritesScreen)
├─ services/            # API calls & caching (PlacesAPI.ts)
├─ navigation/          # React Navigation stack & tabs
├─ jest.setup.js         # Jest mocks & setup
├─ App.tsx              # App entry point
├─ package.json
└─ README.md
---------------------------------------------------------------------------------------
Testing

Run tests

npm test

Jest Setup:

Mocks AsyncStorage

Mocks Expo Location API

Mocks fetch for Google Places API

Example test:

import { render } from '@testing-library/react-native';
import HomeScreen from '../screens/HomeScreen';

test('renders home screen correctly', () => {
  const { getByText } = render(<HomeScreen />);
  expect(getByText('Nearby Restaurants')).toBeTruthy();
});
-------------------------------------------------------------------------------------------------
Future Extensions

Firebase authentication (sign-in / sign-up)

Cloud-based favorites storage

Push notifications for new restaurants

Ratings and reviews from users

Dark mode support
