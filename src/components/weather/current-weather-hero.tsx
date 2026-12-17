import { Check, Home, MapPin, Star, Thermometer } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { WeatherIcon } from "@/components/weather/weather-icon";
import { capitalizeWords, formatUnixDate } from "@/lib/utils";
import type { CurrentWeather } from "@/types/weather.types";

interface CurrentWeatherHeroProps {
  weather: CurrentWeather;
  isFavorite?: boolean;
  isDefaultCity?: boolean;
  onToggleFavorite?: (city: string) => void;
  onSetDefaultCity?: (city: string) => void;
}

export function CurrentWeatherHero({
  weather,
  isFavorite = false,
  isDefaultCity = false,
  onToggleFavorite,
  onSetDefaultCity,
}: CurrentWeatherHeroProps) {
  const formattedDate = formatUnixDate(
    weather.observedAt,
    weather.timezoneOffset,
  );

  return (
    <Card className="relative overflow-hidden border-primary/25 bg-gradient-to-br from-card via-card to-primary/10">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />

      <CardContent className="p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="default">
                <MapPin className="h-3.5 w-3.5" />
                {weather.city}, {weather.country}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {formattedDate}
              </span>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-6xl font-bold tracking-tight text-card-foreground sm:text-7xl">
                {weather.temperature}°C
              </span>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p className="font-medium text-primary">
                  {capitalizeWords(weather.conditionDescription)}
                </p>
                <p className="flex items-center gap-1">
                  <Thermometer className="h-3.5 w-3.5" />
                  Feels like {weather.feelsLike}°C
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <p className="text-xs text-muted-foreground">
                High {weather.tempMax}°C &bull; Low {weather.tempMin}°C &bull;
                Cloudiness {weather.cloudiness}%
              </p>
            </div>

            {(onToggleFavorite || onSetDefaultCity) && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {onToggleFavorite && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => onToggleFavorite(weather.city)}
                  >
                    <Star
                      className={
                        isFavorite
                          ? "h-3.5 w-3.5 fill-amber-400 text-amber-400"
                          : "h-3.5 w-3.5"
                      }
                    />
                    {isFavorite ? "Saved in Favorites" : "Add to Favorites"}
                  </Button>
                )}

                {onSetDefaultCity && (
                  <Button
                    type="button"
                    variant={isDefaultCity ? "outline" : "secondary"}
                    size="sm"
                    disabled={isDefaultCity}
                    onClick={() => onSetDefaultCity(weather.city)}
                  >
                    {isDefaultCity ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Home City
                      </>
                    ) : (
                      <>
                        <Home className="h-3.5 w-3.5" />
                        Set as Home City
                      </>
                    )}
                  </Button>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 self-start rounded-2xl border border-border bg-background/60 px-6 py-4 md:self-center">
            <WeatherIcon
              iconCode={weather.iconCode}
              className="h-16 w-16 sm:h-20 sm:w-20"
            />
            <div className="text-right">
              <p className="text-sm font-semibold text-card-foreground">
                {weather.conditionMain}
              </p>
              <p className="text-xs text-muted-foreground">
                {weather.coords.lat.toFixed(2)}°,{" "}
                {weather.coords.lon.toFixed(2)}°
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
