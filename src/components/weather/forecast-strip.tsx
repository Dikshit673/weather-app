import { Link } from "@tanstack/react-router";
import { ArrowRight, Umbrella } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeatherIcon } from "@/components/weather/weather-icon";
import { formatUnixTime } from "@/lib/utils";
import type { WeatherForecast } from "@/types/weather.types";

interface ForecastStripProps {
  forecast: WeatherForecast;
  cityQuery: string;
}

export function ForecastStrip({ forecast, cityQuery }: ForecastStripProps) {
  const upcomingIntervals = forecast.items.slice(0, 6);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle>Upcoming 18-Hour Outlook</CardTitle>
        <Link
          to="/forecast"
          search={{ city: cityQuery }}
          className="inline-flex items-center gap-1 text-xs font-medium text-primary transition-opacity hover:opacity-80"
        >
          Full 5-day forecast
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {upcomingIntervals.map((item) => (
            <div
              key={item.timestamp}
              className="flex flex-col items-center gap-2 rounded-xl border border-border bg-background/60 p-3.5 text-center"
            >
              <span className="text-xs font-medium text-muted-foreground">
                {formatUnixTime(item.timestamp, forecast.timezoneOffset)}
              </span>
              <WeatherIcon iconCode={item.iconCode} className="h-8 w-8" />
              <span className="text-lg font-semibold text-card-foreground">
                {item.temperature}°C
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-primary">
                <Umbrella className="h-3 w-3" />
                {item.precipitationChance}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
