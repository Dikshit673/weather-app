import { Droplets, Eye, Gauge, Wind } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import type { CurrentWeather } from "@/types/weather.types";

interface WeatherMetricsGridProps {
  weather: CurrentWeather;
}

export function WeatherMetricsGrid({ weather }: WeatherMetricsGridProps) {
  const metrics = [
    {
      label: "Wind Speed",
      value: `${weather.windSpeedKmph} km/h`,
      icon: Wind,
      accent: "text-sky-500 dark:text-sky-400 bg-sky-500/10",
    },
    {
      label: "Humidity",
      value: `${weather.humidity}%`,
      icon: Droplets,
      accent: "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10",
    },
    {
      label: "Pressure",
      value: `${weather.pressure} hPa`,
      icon: Gauge,
      accent: "text-indigo-500 dark:text-indigo-400 bg-indigo-500/10",
    },
    {
      label: "Visibility",
      value: `${weather.visibilityKm} km`,
      icon: Eye,
      accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card key={metric.label}>
            <CardContent className="flex items-center gap-3.5 p-5">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${metric.accent}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{metric.label}</p>
                <p className="truncate text-lg font-semibold text-card-foreground">
                  {metric.value}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
