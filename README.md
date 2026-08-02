# github test - Daily Water Intake Tracker

A seamless, responsive daily hydration tracking application built with **React**, **Tailwind CSS**, and **Firebase (Firestore + Auth)** backend. Built with Google AI Studio and designed for instant static deployment on **GitHub Pages**.

## 🌟 Key Features

- **Seamless Water Intake Logging**: Quick one-tap presets (+250ml glass, +500ml bottle, +750ml flask) plus custom volumes with optional notes.
- **Beverage Categorization**: Track Water, Sparkling Water, Tea, Coffee, Juice, and other drink types.
- **Visual Progress Ring**: Interactive liquid hydration ring showing real-time intake vs daily target goal.
- **Unit Conversion**: Toggle dynamically between Milliliters (`ml`) and Fluid Ounces (`oz`).
- **Firebase Persistence**: Real-time synchronization with Firebase Firestore and Auth with resilient local offline cache fallback.
- **Weekly Intake Analytics**: 7-day visual bar charts comparing daily intake against personal target goals.
- **Hydration Reminders**: Built-in countdown timer and daily hydration best practices.
- **GitHub Pages & Google Jules Ready**: Configured with Vite relative asset paths (`base: './'`) and GitHub Actions deployment pipeline (`.github/workflows/deploy.yml`).

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion (framer-motion)
- **Backend / Persistence**: Firebase Firestore Database & Firebase Anonymous Auth
- **Icons**: Lucide React
- **Build Tool**: Vite with ESBuild
- **Deployment**: Compatible with Google Cloud Run & GitHub Pages (`gh-pages`)

## 🚀 Local Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/username/github-test.git
   cd github-test
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

4. **Build for production / GitHub Pages**:
   ```bash
   npm run build
   ```
   The compiled static distribution files will be generated in `/dist`.

## 🌐 Deploying to GitHub Pages

This project is pre-configured for GitHub Pages deployment using GitHub Actions:

1. Push this repository to GitHub on branch `main`.
2. Go to repository **Settings > Pages**.
3. Under **Build and deployment > Source**, select **Deploy from a branch** and pick `gh-pages` branch.
4. The GitHub Action in `.github/workflows/deploy.yml` will automatically build and publish the app!

## 🤖 Code Analysis for Google Jules AI

The project architecture is clean and fully componentized for automated static analysis:
- `/src/types.ts`: Strongly-typed TypeScript declarations.
- `/src/firebase.ts`: Firebase Auth & Firestore client logic with error wrappers.
- `/src/components/`: Modular React components for Progress, Quick Logging, History, Analytics, and Settings.
- `/firebase-applet-config.json`: Firebase project credentials.
