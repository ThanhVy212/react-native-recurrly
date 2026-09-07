<p align="center">
  <img src="assets/icons/logo.png" alt="Recurrly Logo" width="100" />
</p>

<h1 align="center">Recurrly</h1>

<p align="center">
  <strong>Track your subscriptions and never miss a payment.</strong>
</p>

<p align="center">
  A modern subscription management app built with React Native and Expo.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-0.81-blue?logo=react" alt="React Native" />
  <img src="https://img.shields.io/badge/Expo-54-black?logo=expo" alt="Expo" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/NativeWind-5-06B6D4" alt="NativeWind" />
  <img src="https://img.shields.io/badge/Clerk-Auth-6C47FF" alt="Clerk" />
</p>

---

## About

Recurrly helps you take control of your recurring expenses. See all your subscriptions in one place, track upcoming renewals, and never overspend on forgotten services. Whether it's Spotify, GitHub, Adobe, or Claude — Recurrly keeps you informed.

---

## Features

### 📊 Dashboard
Get a bird's-eye view of your finances. See your total balance, upcoming renewals, and a full list of active subscriptions at a glance.

### 🔍 Search & Filter
Instantly find any subscription by name or category. No more scrolling through long lists.

### 📦 Subscription Cards
Expandable cards that reveal full details — payment method, billing category, start date, renewal date, and current status (active, paused, or cancelled).

### ➕ Create Subscriptions
Add new subscriptions with a simple modal form. Set the name, price, billing frequency (monthly or yearly), and assign a category.

### 🏷️ Categories
Organize subscriptions by type:
- 🎬 Entertainment (Spotify, Netflix, etc.)
- 🤖 AI Tools (Claude, OpenAI, etc.)
- 💻 Developer Tools (GitHub, etc.)
- 🎨 Design (Figma, Canva, etc.)
- 📝 Productivity (Notion, Dropbox, etc.)
- 📁 Other

### 🔐 Authentication
Secure email/password sign-up and sign-in with email verification. Powered by Clerk with token caching for seamless sessions.

### 📈 Analytics
PostHog integration tracks screen views, user actions, and custom events — giving you insight into how the app is used.

### 🎨 Modern UI
- Warm yellow/cream theme with orange accents
- Floating pill-style bottom navigation
- Plus Jakarta Sans font family
- Smooth animations with react-native-reanimated
- Keyboard-aware forms

---

## Tech Stack

| Category | Technology | Purpose |
|---|---|---|
| 🏗️ Framework | React Native + Expo ~54 | Cross-platform mobile development |
| 🗂️ Routing | expo-router | File-based navigation |
| 💻 Language | TypeScript ~5.9 | Type safety and better DX |
| 🎨 Styling | NativeWind v5 (Tailwind CSS) | Utility-first CSS for React Native |
| 🗃️ State | Zustand | Lightweight state management |
| 🔐 Auth | Clerk | Authentication and user management |
| 📊 Analytics | PostHog | Event tracking and analytics |
| ✨ Animation | react-native-reanimated | Smooth 60fps animations |
| 🖋️ Fonts | Plus Jakarta Sans | Clean, modern typography |

---


## Getting Started

### Prerequisites

- 📦 Node.js 18+
- 🛠️ Expo CLI (`npm install -g expo-cli`)
- 📱 Android Studio (for Android) or Xcode (for iOS)

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Add your keys to `.env`:

```env
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN=phc_...
EXPO_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
```

### 3. Start the app

```bash
npx expo start
```

Then choose your platform:
- 📱 Development build (recommended)
- 🤖 Android emulator
- 🍎 iOS simulator
- 🌐 Expo Go (limited sandbox)

---

<p align="center">
  Built with ❤️ using React Native and Expo
</p>
