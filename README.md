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

1. **Clone the repository**  
```bash
git clone https://github.com/<your-username>/restaurant-finder.git
cd restaurant-finder
