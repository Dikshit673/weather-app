import { queryOptions, skipToken, useQuery } from "@tanstack/react-query";

import {
  fetchCurrentWeatherByCity,
  fetchCurrentWeatherByCoords,
  fetchForecastByCity,
  fetchForecastByCoords,
} from "@/api/weather.api";
import { weatherKeys } from "@/queries/query-keys";
import type { WeatherLocationQuery } from "@/types/weather.types";

const FIVE_MINUTES_MS = 5 * 60 * 1000;
const TEN_MINUTES_MS = 10 * 60 * 1000;

export function currentWeatherQueryOptions(
  location: WeatherLocationQuery | null,
) {
  return queryOptions({
    queryKey: location
      ? weatherKeys.currentByLocation(location)
      : ([...weatherKeys.current(), "idle"] as const),
    queryFn: location
      ? () =>
          location.type === "city"
            ? fetchCurrentWeatherByCity(location.city)
            : fetchCurrentWeatherByCoords({
                lat: location.lat,
                lon: location.lon,
              })
      : skipToken,
    staleTime: FIVE_MINUTES_MS,
    retry: 1,
  });
}

export function forecastQueryOptions(location: WeatherLocationQuery | null) {
  return queryOptions({
    queryKey: location
      ? weatherKeys.forecastByLocation(location)
      : ([...weatherKeys.forecast(), "idle"] as const),
    queryFn: location
      ? () =>
          location.type === "city"
            ? fetchForecastByCity(location.city)
            : fetchForecastByCoords({
                lat: location.lat,
                lon: location.lon,
              })
      : skipToken,
    staleTime: TEN_MINUTES_MS,
    retry: 1,
  });
}

/**
 * Fetches current weather for either a searched city or coordinates.
 */
export function useCurrentWeatherQuery(location: WeatherLocationQuery | null) {
  return useQuery(currentWeatherQueryOptions(location));
}

/**
 * Fetches 5-day / 3-hour forecast for either a searched city or coordinates.
 */
export function useWeatherForecastQuery(location: WeatherLocationQuery | null) {
  return useQuery(forecastQueryOptions(location));
}
