import { useCallback, useEffect, useState } from "react";

const PREFERENCES_STORAGE_KEY = "skypulse-preferences";
export const DEFAULT_FALLBACK_CITY = "New Delhi";

export interface WeatherPreferences {
  defaultCity: string | null;
  favoriteCities: string[];
  hasCompletedOnboarding: boolean;
}

const DEFAULT_PREFERENCES: WeatherPreferences = {
  defaultCity: null,
  favoriteCities: [],
  hasCompletedOnboarding: false,
};

function loadPreferences(): WeatherPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;

  try {
    const raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<WeatherPreferences>;
    return {
      defaultCity:
        typeof parsed.defaultCity === "string" && parsed.defaultCity.trim()
          ? parsed.defaultCity.trim()
          : null,
      favoriteCities: Array.isArray(parsed.favoriteCities)
        ? parsed.favoriteCities.filter(
            (city): city is string =>
              typeof city === "string" && city.trim().length > 0,
          )
        : [],
      hasCompletedOnboarding: Boolean(parsed.hasCompletedOnboarding),
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

/**
 * Persists user weather preferences (home city, favorite cities, onboarding state)
 * in localStorage so location permission is never requested unprompted.
 */
export function useWeatherPreferences() {
  const [preferences, setPreferences] =
    useState<WeatherPreferences>(loadPreferences);

  useEffect(() => {
    window.localStorage.setItem(
      PREFERENCES_STORAGE_KEY,
      JSON.stringify(preferences),
    );
  }, [preferences]);

  const setDefaultCity = useCallback((city: string) => {
    const trimmed = city.trim();
    if (!trimmed) return;

    setPreferences((prev) => ({
      ...prev,
      defaultCity: trimmed,
      hasCompletedOnboarding: true,
    }));
  }, []);

  const dismissOnboarding = useCallback(() => {
    setPreferences((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
    }));
  }, []);

  const isFavoriteCity = useCallback(
    (city: string) =>
      preferences.favoriteCities.some(
        (fav) => fav.toLowerCase() === city.trim().toLowerCase(),
      ),
    [preferences.favoriteCities],
  );

  const toggleFavoriteCity = useCallback((city: string) => {
    const trimmed = city.trim();
    if (!trimmed) return;

    setPreferences((prev) => {
      const exists = prev.favoriteCities.some(
        (fav) => fav.toLowerCase() === trimmed.toLowerCase(),
      );
      const nextFavorites = exists
        ? prev.favoriteCities.filter(
            (fav) => fav.toLowerCase() !== trimmed.toLowerCase(),
          )
        : [...prev.favoriteCities, trimmed];

      return {
        ...prev,
        favoriteCities: nextFavorites,
      };
    });
  }, []);

  const removeFavoriteCity = useCallback((city: string) => {
    setPreferences((prev) => ({
      ...prev,
      favoriteCities: prev.favoriteCities.filter(
        (fav) => fav.toLowerCase() !== city.trim().toLowerCase(),
      ),
    }));
  }, []);

  return {
    preferences,
    effectiveDefaultCity: preferences.defaultCity ?? DEFAULT_FALLBACK_CITY,
    setDefaultCity,
    dismissOnboarding,
    isFavoriteCity,
    toggleFavoriteCity,
    removeFavoriteCity,
  };
}
