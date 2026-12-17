import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle, Droplets, Umbrella, Wind } from "lucide-react";
import { useState } from "react";

import { getApiErrorMessage } from "@/api/axios-client";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { WeatherIcon } from "@/components/weather/weather-icon";
import { WeatherSearchBar } from "@/components/weather/weather-search-bar";
import { useGeolocation } from "@/hooks/use-geolocation";
import { useWeatherPreferences } from "@/hooks/use-weather-preferences";
import {
  capitalizeWords,
  formatUnixDate,
  formatUnixTime,
} from "@/lib/utils";
import { useWeatherForecastQuery } from "@/queries/weather.queries";
import type { ForecastItem, WeatherLocationQuery } from "@/types/weather.types";

interface ForecastSearch {
  city?: string;
}

export const Route = createFileRoute("/forecast")({
  validateSearch: (search: Record<string, unknown>): ForecastSearch => ({
    city: typeof search.city === "string" ? search.city : undefined,
  }),
  component: ForecastPage,
});

function groupForecastByDay(items: ForecastItem[], timezoneOffset: number) {
  const groups = new Map<string, ForecastItem[]>();

  for (const item of items) {
    const dayLabel = formatUnixDate(item.timestamp, timezoneOffset);
    const existing = groups.get(dayLabel);
    if (existing) {
      existing.push(item);
    } else {
      groups.set(dayLabel, [item]);
    }
  }

  return Array.from(groups.entries());
}

function ForecastPage() {
  const { city: searchCity } = Route.useSearch();
  const { isLocating, geoError, clearGeoError, locateUser } = useGeolocation();
  const { preferences, effectiveDefaultCity, removeFavoriteCity } =
    useWeatherPreferences();

  const [selectedLocation, setSelectedLocation] =
    useState<WeatherLocationQuery | null>(() =>
      searchCity ? { type: "city", city: searchCity } : null,
    );

  const activeLocation: WeatherLocationQuery = selectedLocation ?? {
    type: "city",
    city: effectiveDefaultCity,
  };
  const forecastQuery = useWeatherForecastQuery(activeLocation);

  const groupedDays = forecastQuery.data
    ? groupForecastByDay(
        forecastQuery.data.items,
        forecastQuery.data.timezoneOffset,
      )
    : [];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            5-Day Weather Forecast
          </h1>
          {forecastQuery.data && (
            <Badge variant="default">
              {forecastQuery.data.city}, {forecastQuery.data.country}
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          3-hour interval breakdown across the next five days.
        </p>
      </div>

      <WeatherSearchBar
        onSearchCity={(city) => {
          clearGeoError();
          setSelectedLocation({ type: "city", city });
        }}
        onUseCurrentLocation={() =>
          locateUser((coords) => setSelectedLocation(coords))
        }
        isLocating={isLocating}
        isFetching={forecastQuery.isFetching}
        favoriteCities={preferences.favoriteCities}
        onRemoveFavorite={removeFavoriteCity}
      />

      {geoError && (
        <p className="text-xs text-destructive">
          Location access failed ({geoError}).
        </p>
      )}

      {forecastQuery.isPending ? (
        <div className="space-y-4">
          <Skeleton className="h-44 rounded-2xl" />
          <Skeleton className="h-44 rounded-2xl" />
        </div>
      ) : forecastQuery.isError ? (
        <Card className="border-destructive/40 bg-destructive/10">
          <CardContent className="flex items-center gap-3 p-6 text-sm text-foreground">
            <AlertCircle className="h-5 w-5 shrink-0 text-destructive" />
            <span>{getApiErrorMessage(forecastQuery.error)}</span>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-5">
          {groupedDays.map(([dayLabel, entries]) => (
            <Card key={dayLabel}>
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-primary">
                  {dayLabel}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {entries.map((entry) => (
                    <div
                      key={entry.timestamp}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/60 p-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <WeatherIcon
                          iconCode={entry.iconCode}
                          className="h-9 w-9 shrink-0"
                        />
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">
                            {formatUnixTime(
                              entry.timestamp,
                              forecastQuery.data?.timezoneOffset,
                            )}
                          </p>
                          <p className="text-base font-bold text-card-foreground">
                            {entry.temperature}°C
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {capitalizeWords(entry.conditionDescription)}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-1 text-right text-[11px] text-muted-foreground">
                        <p className="inline-flex items-center justify-end gap-1 text-primary">
                          <Umbrella className="h-3 w-3" />
                          {entry.precipitationChance}%
                        </p>
                        <p className="flex items-center justify-end gap-1">
                          <Wind className="h-3 w-3" />
                          {entry.windSpeedKmph} km/h
                        </p>
                        <p className="flex items-center justify-end gap-1">
                          <Droplets className="h-3 w-3" />
                          {entry.humidity}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
