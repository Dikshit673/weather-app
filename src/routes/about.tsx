import { createFileRoute } from "@tanstack/react-router";
import { CloudSun, Cpu, Layers, Route as RouteIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

const ARCHITECTURE_HIGHLIGHTS = [
  {
    title: "React 19 + React Compiler",
    description:
      "Automatic memoization and optimized re-renders powered by babel-plugin-react-compiler and Vite.",
    icon: Cpu,
  },
  {
    title: "TanStack Router",
    description:
      "Type-safe file-based routing with automatic code splitting and search parameter validation.",
    icon: RouteIcon,
  },
  {
    title: "TanStack Query + Axios",
    description:
      "Centralized query key factories, smart caching, and clean Axios interceptors for OpenWeatherMap.",
    icon: Layers,
  },
  {
    title: "Shadcn-Style CSS Variables",
    description:
      "Responsive light and dark theme tokens with reusable UI primitives and Lucide icons.",
    icon: CloudSun,
  },
];

function AboutPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          About SkyPulse
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          SkyPulse is a modern TypeScript weather application providing
          real-time meteorological metrics, saved favorite cities, and 5-day
          forecasts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {ARCHITECTURE_HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardHeader className="flex flex-row items-center gap-3 pb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
