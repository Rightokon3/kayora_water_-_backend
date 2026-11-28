# Kayora Water

Kayora Water is a cross-platform mobile and web storefront for ordering bottled water and 18.9L dispenser bottles. It is built with Expo, Expo Router, React Native, and TypeScript, and uses a protected REST API for authentication, products, carts, addresses, orders, tracking, and account settings.

The app supports Android, iOS, and a static web build. Native maps use MapLibre React Native, while the web uses Leaflet or MapLibre-compatible web components depending on the screen.

## Features

- Onboarding and login/signup flows
- Session persistence with SecureStore on native platforms and local storage on web
- Product catalog, search, categories, and product detail screens
- Cart management and order checkout
- Saved delivery addresses and location setup
- Native device-location and interactive map picking
- Nearby-driver lookup and live rider tracking
- Order history, order details, reorder, and order tracking
- Profile, notification, account, and security settings
- Distributor application flow
- Offline detection with a retryable offline screen
- Automatic dark/light user interface styling

## Product Catalog

The shared demo catalog currently includes:

| Product | Size | Typical price |
| --- | ---: | ---: |
| Sharp-Sharp | 30 CL | 300 |
| Original | 50 CL | 400 |
| Jara | 75 CL | 550 |
| Never Finish | 18.9 L | 3,500 |

Prices and catalog availability are presented by the app, but live product and order operations are connected to the API.

## Tech Stack

- Expo SDK 58
- Expo Router 58
- React 19 / React Native 0.88
- TypeScript 6
- MapLibre React Native and MapLibre GL
- Leaflet and React Leaflet for web maps
- Expo Location
- Expo SecureStore
- React Native AsyncStorage
- React Native NetInfo
- EAS Build and EAS Update

## Project Structure

```text
src/
  app/                 File-based routes and screens
  components/          Shared UI, maps, onboarding, and offline views
  constants/           API, product, color, and theme configuration
  context/             Authentication context
  hooks/               Onboarding, network, storage, and theme hooks
  services/            Persistent profile, address, and cart storage
  types/               Shared TypeScript types
utils/                 Validation and location helpers
assets/                App logo and onboarding assets
android/               Generated Android native project
```

## Prerequisites

- Node.js and npm
- Expo CLI through `npx expo`
- Android Studio and an emulator, or a physical device
- Xcode and the iOS Simulator for iOS development on macOS
- A running Kayora backend API

## Environment Setup

Create a `.env` file in the project root:

```env
EXPO_PUBLIC_API_URL=https://your-backend.example.com
```

`EXPO_PUBLIC_API_URL` is the backend origin only. Do not include a trailing slash or `/api`; the app appends routes such as `/api/login`, `/api/products`, and `/api/orders`.

This value is included in the client bundle. Never place private keys or secrets in `EXPO_PUBLIC_*` variables.

## Installation

```bash
npm install
npx expo start
```

The Expo developer menu can open the app with:

```bash
npm run android
npm run ios
npm run web
```

Use `npm run android` or `npm run ios` only when a matching development environment is available.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm start` | Start the Expo development server |
| `npm run android` | Build and run the Android app |
| `npm run ios` | Build and run the iOS app |
| `npm run web` | Start the web development server |
| `npm run lint` | Run Expo/ESLint checks |

## API Integration

The API base is defined in `src/constants/api.ts` and expects `EXPO_PUBLIC_API_URL`.

Protected requests send the stored bearer token in the `Authorization` header. Main endpoint groups include:

- Authentication: `/api/register`, `/api/login`, `/api/logout`
- Catalog: `/api/products`
- Cart: `/api/cart`, `/api/cart/add`, `/api/cart/update`
- Addresses: `/api/addresses`, `/api/saved-addresses`
- Orders: `/api/orders`, `/api/orders/place`
- User: `/api/user-profile`, `/api/user/settings`
- Drivers and tracking: `/api/drivers/nearby`, `/api/orders/{id}/track`
- Distributor applications: `/api/distributor/apply`

The backend must support CORS for browser development and the app's configured native/web origins.

## Storage

Native authentication and application data use Expo SecureStore. Web data is stored in `localStorage`. Cart, address, route setup, and profile data are handled by `src/services/storage.ts`; product detail pages also use a web/native-compatible cart fallback in places.

## Maps and Location

The app requests location permission only for features that use the user's position. Native screens use MapLibre and Expo Location, while web screens provide equivalent browser location and map behavior.

## Building

EAS build profiles are configured in `eas.json`:

- `development`: development client, internal distribution
- `preview`: internal APK distribution for Android
- `production`: production build with remote version auto-increment

Example development build:

```bash
npx eas-cli build --profile development --platform android
```

The Expo project is configured with the EAS project ID in `app.json`.

## Validation

Run the project lint check:

```bash
npm run lint
```

## License

See `LICENSE` for license information.
