import { Clock, Sunrise, Sunset } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { useCurrentTime } from "@/hooks/use-current-time";
import { formatUnixTime } from "@/lib/utils";
import type { CurrentWeather } from "@/types/weather.types";

interface WeatherSunScheduleProps {
  weather: CurrentWeather;
}

export function WeatherSunSchedule({ weather }: WeatherSunScheduleProps) {
  const currentTime = useCurrentTime();
  const sunriseTime = formatUnixTime(weather.sunrise, weather.timezoneOffset);
  const sunsetTime = formatUnixTime(weather.sunset, weather.timezoneOffset);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <Card>
        <CardContent className="flex items-center gap-3.5 p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 dark:text-amber-400">
            <Sunrise className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              Sunrise (City Local)
            </p>
            <p className="text-lg font-semibold text-card-foreground">
              {sunriseTime}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-center gap-3.5 p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 dark:text-orange-400">
            <Sunset className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Sunset (City Local)</p>
            <p className="text-lg font-semibold text-card-foreground">
              {sunsetTime}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-center gap-3.5 p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500 dark:text-violet-400">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Your Current Time</p>
            <p className="text-lg font-semibold tabular-nums text-card-foreground">
              {currentTime}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
