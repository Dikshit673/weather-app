import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSun,
  CloudSunRain,
  Moon,
  Snowflake,
  Sun,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface WeatherIconProps {
  iconCode: string;
  className?: string;
}

export function WeatherIcon({ iconCode, className }: WeatherIconProps) {
  const isNight = iconCode.endsWith("n");
  const baseCode = iconCode.slice(0, 2);

  switch (baseCode) {
    case "01":
      return isNight ? (
        <Moon className={cn("text-indigo-300", className)} />
      ) : (
        <Sun className={cn("text-amber-400", className)} />
      );
    case "02":
      return isNight ? (
        <CloudMoon className={cn("text-indigo-300", className)} />
      ) : (
        <CloudSun className={cn("text-amber-300", className)} />
      );
    case "03":
    case "04":
      return <Cloud className={cn("text-slate-300", className)} />;
    case "09":
      return <CloudRain className={cn("text-sky-400", className)} />;
    case "10":
      return <CloudSunRain className={cn("text-sky-300", className)} />;
    case "11":
      return <CloudLightning className={cn("text-yellow-400", className)} />;
    case "13":
      return <Snowflake className={cn("text-cyan-200", className)} />;
    case "50":
      return <CloudFog className={cn("text-slate-400", className)} />;
    default:
      return <Sun className={cn("text-amber-400", className)} />;
  }
}
