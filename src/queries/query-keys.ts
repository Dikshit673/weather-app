import type { WeatherLocationQuery } from "@/types/weather.types";

/**
 * Centralized TanStack Query key factory for weather and forecast queries.
 */
export const weatherKeys = {
  all: ["weather"] as const,
  current: () => [...weatherKeys.all, "current"] as const,
  currentByLocation: (location: WeatherLocationQuery) =>
    location.type === "city"
      ? ([
          ...weatherKeys.current(),
          "city",
          location.city.trim().toLowerCase(),
        ] as const)
      : ([
          ...weatherKeys.current(),
          "coords",
          Number(location.lat.toFixed(3)),
          Number(location.lon.toFixed(3)),
        ] as const),
  forecast: () => [...weatherKeys.all, "forecast"] as const,
  forecastByLocation: (location: WeatherLocationQuery) =>
    location.type === "city"
      ? ([
          ...weatherKeys.forecast(),
          "city",
          location.city.trim().toLowerCase(),
        ] as const)
      : ([
          ...weatherKeys.forecast(),
          "coords",
          Number(location.lat.toFixed(3)),
          Number(location.lon.toFixed(3)),
        ] as const),
};
