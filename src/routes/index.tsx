import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle, RefreshCw } from "lucide-react";
import { useState } from "react";

import { getApiErrorMessage } from "@/api/axios-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CurrentWeatherHero } from "@/components/weather/current-weather-hero";
import { FirstTimeCityPrompt } from "@/components/weather/first-time-city-prompt";
import { ForecastStrip } from "@/components/weather/forecast-strip";
import { WeatherDashboardSkeleton } from "@/components/weather/weather-dashboard-skeleton";
import { WeatherMetricsGrid } from "@/components/weather/weather-metrics-grid";
import { WeatherSearchBar } from "@/components/weather/weather-search-bar";
import { WeatherSunSchedule } from "@/components/weather/weather-sun-schedule";
import { useGeolocation } from "@/hooks/use-geolocation";
import { useWeatherPreferences } from "@/hooks/use-weather-preferences";
import {
  useCurrentWeatherQuery,
  useWeatherForecastQuery,
} from "@/queries/weather.queries";
import type { WeatherLocationQuery } from "@/types/weather.types";

export const Route = createFileRoute("/")({
  component: HomeWeatherPage,
});

function HomeWeatherPage() {
  const { isLocating, geoError, clearGeoError, locateUser } = useGeolocation();
  const {
    preferences,
    effectiveDefaultCity,
    setDefaultCity,
    dismissOnboarding,
    isFavoriteCity,
    toggleFavoriteCity,
    removeFavoriteCity,
  } = useWeatherPreferences();

  const [selectedLocation, setSelectedLocation] =
    useState<WeatherLocationQuery | null>(null);

  const activeLocation: WeatherLocationQuery = selectedLocation ?? {
    type: "city",
    city: effectiveDefaultCity,
  };

  const weatherQuery = useCurrentWeatherQuery(activeLocation);
  const forecastQuery = useWeatherForecastQuery(activeLocation);

  const handleSearchCity = (city: string) => {
    clearGeoError();
    setSelectedLocation({ type: "city", city });
  };

  const handleSelectHomeCity = (city: string) => {
    clearGeoError();
    setDefaultCity(city);
    setSelectedLocation({ type: "city", city });
  };

  const handleUseCurrentLocation = () => {
    locateUser((coordsLocation) => {
      dismissOnboarding();
      setSelectedLocation(coordsLocation);
    });
  };

  return (
    <div className="space-y-6">
      <section className="space-y-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Live Weather Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Real-time conditions, atmospheric metrics, and upcoming forecast.
          </p>
        </div>

        {!preferences.hasCompletedOnboarding && (
          <FirstTimeCityPrompt
            onSelectHomeCity={handleSelectHomeCity}
            onUseCurrentLocation={handleUseCurrentLocation}
            onDismiss={dismissOnboarding}
            isLocating={isLocating}
          />
        )}

        <WeatherSearchBar
          onSearchCity={handleSearchCity}
          onUseCurrentLocation={handleUseCurrentLocation}
          isLocating={isLocating}
          isFetching={weatherQuery.isFetching}
          favoriteCities={preferences.favoriteCities}
          onRemoveFavorite={removeFavoriteCity}
        />

        {geoError && (
          <p className="text-xs text-destructive">
            Location access failed ({geoError}). You can search for any city
            above.
          </p>
        )}
      </section>

      {weatherQuery.isPending ? (
        <WeatherDashboardSkeleton />
      ) : weatherQuery.isError ? (
        <Card className="border-destructive/40 bg-destructive/10">
          <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
              <div>
                <h2 className="text-sm font-semibold text-foreground">
                  Unable to load weather data
                </h2>
                <p className="text-sm text-muted-foreground">
                  {getApiErrorMessage(weatherQuery.error)}
                </p>
              </div>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => weatherQuery.refetch()}
            >
              <RefreshCw className="h-4 w-4" />
              Retry
            </Button>
          </CardContent>
        </Card>
      ) : weatherQuery.data ? (
        <div className="space-y-6">
          <CurrentWeatherHero
            weather={weatherQuery.data}
            isFavorite={isFavoriteCity(weatherQuery.data.city)}
            isDefaultCity={
              preferences.defaultCity?.toLowerCase() ===
              weatherQuery.data.city.toLowerCase()
            }
            onToggleFavorite={toggleFavoriteCity}
            onSetDefaultCity={setDefaultCity}
          />
          <WeatherMetricsGrid weather={weatherQuery.data} />
          <WeatherSunSchedule weather={weatherQuery.data} />
          {forecastQuery.data && (
            <ForecastStrip
              forecast={forecastQuery.data}
              cityQuery={weatherQuery.data.city}
            />
          )}
        </div>
      ) : null}
    </div>
  );
}
