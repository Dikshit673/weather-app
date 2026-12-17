# SkyPulse — Live Weather & Forecast

A modern weather dashboard built with **Vite**, **React 19**, **React Compiler**, **TypeScript**, **Tailwind CSS v4**, **TanStack Router** (file-based routing), and **TanStack Query** with **Axios**.

## Features

- **Live Weather Dashboard (`/`)**: Current temperature, feels-like, min/max, cloudiness, wind speed, humidity, pressure, visibility, city-local sunrise/sunset, and a live clock.
- **5-Day / 3-Hour Forecast (`/forecast`)**: Grouped daily forecast with precipitation probability, wind speed, and humidity.
- **First-Time City Onboarding & Favorites**: Never prompts for browser geolocation automatically on page load. Users can choose a home city, save favorite cities, or explicitly click **My Location** to request browser coordinates.
- **Light & Dark Theming**: Shadcn-style CSS variable tokens (`--background`, `--foreground`, `--card`, `--primary`, etc.) with a persisted theme toggle and themed scrollbars.
- **API & Caching Layer**: Typed Axios client with OpenWeatherMap interceptors and centralized TanStack Query key factories.

## Tech Stack

- **Framework**: React 19 + Vite 8 + TypeScript 6
- **Compiler**: `babel-plugin-react-compiler` via `@rolldown/plugin-babel`
- **Routing**: `@tanstack/react-router` + `@tanstack/router-plugin` (file-based routes with auto code splitting)
- **Data Fetching**: `@tanstack/react-query` + `axios`
- **Styling & Icons**: Tailwind CSS v4 (`@tailwindcss/vite`), `cn`, `class-variance-authority`, `lucide-react`
- **Linting**: ESLint 9 + `typescript-eslint` + `eslint-plugin-simple-import-sort`

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and add your [OpenWeatherMap](https://openweathermap.org/api) API key:

   ```env
   VITE_MY_API_KEY=your_openweathermap_api_key_here
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

## Available Scripts

| Script              | Description                                         |
| ------------------- | --------------------------------------------------- |
| `npm run dev`       | Start Vite dev server with HMR                      |
| `npm run build`     | Run `tsc -b` and build production bundle to `dist/` |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`)       |
| `npm run lint`      | Run ESLint across the project                       |
| `npm run preview`   | Preview the production build locally                |

## Project Structure

```text
src/
├── api/            # Axios client & OpenWeatherMap API functions
├── components/
│   ├── layout/     # Navbar & footer
│   ├── ui/         # Reusable shadcn-style UI primitives
│   └── weather/    # Weather dashboard, search, forecast & onboarding widgets
├── hooks/          # Theme, geolocation, live clock & persisted preferences
├── lib/            # Utility helpers (cn, unit & time formatting)
├── queries/        # TanStack Query key factories & query hooks
├── routes/         # TanStack Router file-based routes (__root, index, forecast, about, contact)
└── types/          # TypeScript interfaces for API & domain models
```
