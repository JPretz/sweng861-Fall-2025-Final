# 
Restaurant Finder Mobile Application

A lightweight, cross-platform mobile application for discovering restaurants nearby. Built with React Native + Expo, this app fetches nearby restaurants using the Google Places API, allows users to save favorites locally, and provides a minimalist, intuitive interface.

Table of Contents

Project Overview

Features

Tech Stack

Setup & Installation

Usage

Folder Structure

Testing

Future Extensions

License

Project Overview

When visiting unfamiliar areas, finding quality restaurants quickly can be challenging. Existing apps often overwhelm users with ads, promotions, or cluttered interfaces.

This app provides:

Geolocation-based restaurant suggestions

Minimalist UI for browsing via list and map views

Favorites saved locally for easy access

Features

Detect current location and fetch nearby restaurants

Display restaurants in list view and map view

Save favorites locally using AsyncStorage

Navigate between Home and Favorites screens

Filter restaurants by rating, price, and open status

Open-source and easy to extend

Tech Stack

Frontend: React Native + Expo

API: Google Places API

Storage: AsyncStorage (for local favorites)

Navigation: React Navigation (Stack + Tab Navigator)

Testing: Jest + React Native Testing Library

Optional: Firebase for future authentication or cloud storage

Setup & Installation
Prerequisites

Node.js v18.x or v20.x (Node 22+ may cause errors with Expo)

npm >= 9.x

Expo CLI: npm install -g expo-cli

Android Studio or Xcode for emulators (optional)

Steps

Clone the repository

git clone https://github.com/<your-username>/restaurant-finder.git
cd restaurant-finder


Install dependencies

npm install


Set up Google Places API key

Create a .env file in the root of the project:

GOOGLE_PLACES_API_KEY=your_api_key_here


Start the Expo development server

npm start


Open on your device

Scan the QR code using Expo Go (iOS/Android)

Or press a for Android emulator, i for iOS simulator

Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

Steps

Clone the repository

git clone [https://github.com/JPretz/sweng861-Fall-2025-Final]
cd restaurant-finder


Install dependencies

npm install


Set up Google Places API key

Create a .env file in the root of the project:

GOOGLE_PLACES_API_KEY=your_api_key_here


Start the Expo development server

npm start


Open on your device

Scan the QR code using Expo Go (iOS/Android)

Or press a for Android emulator, i for iOS simulator

Usage

Home Screen:

Detects your current location automatically

Displays nearby restaurants in a list or map view

Search & Filters:

Search by keyword

Filter by rating, price, or open status

Favorites:

Tap the heart icon to save a restaurant locally

View saved favorites in the Favorites tab
-------------------------------------------------------------------------------------------------------
the file were too big more than 60mb i have to submit them individually
bu that was the actual folder structure for the my project
Folder Structure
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
--------------------------------------------------------------------------------------------------------
Testing

Run tests

npm test


Jest Setup:

Mocks AsyncStorage

Mocks Expo Location API

Mocks fetch for Google Places API
-----------------------------------------------------------------------------------------------------------
Example test:

import { render } from '@testing-library/react-native';
import HomeScreen from '../screens/HomeScreen';

test('renders home screen correctly', () => {
  const { getByText } = render(<HomeScreen />);
  expect(getByText('Nearby Restaurants')).toBeTruthy();
});
--------------------------------------------------------------------------------------------------------------------
Future Extensions

Firebase authentication (sign-in / sign-up)

Cloud-based favorites storage

Push notifications for new restaurants

Ratings and reviews from users

Dark mode support

