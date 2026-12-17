import { useCallback, useState } from "react";

import type { WeatherLocationQuery } from "@/types/weather.types";

interface UseGeolocationResult {
  isLocating: boolean;
  geoError: string | null;
  clearGeoError: () => void;
  locateUser: (onLocated: (location: WeatherLocationQuery) => void) => void;
}

/**
 * Requests browser geolocation only when explicitly triggered by the user.
 */
export function useGeolocation(): UseGeolocationResult {
  const [isLocating, setIsLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const clearGeoError = useCallback(() => {
    setGeoError(null);
  }, []);

  const locateUser = useCallback(
    (onLocated: (location: WeatherLocationQuery) => void) => {
      if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
        setGeoError("Geolocation is not supported by your browser.");
        return;
      }

      setIsLocating(true);
      setGeoError(null);

      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsLocating(false);
          onLocated({
            type: "coords",
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        (error) => {
          setGeoError(error.message);
          setIsLocating(false);
        },
        { timeout: 8000, maximumAge: 300_000 },
      );
    },
    [],
  );

  return { isLocating, geoError, clearGeoError, locateUser };
}
