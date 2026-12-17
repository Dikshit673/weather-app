import { Compass, LocateFixed, Sparkles, X } from "lucide-react";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const STARTER_CITIES = ["New Delhi", "London", "Tokyo", "New York"] as const;

interface FirstTimeCityPromptProps {
  onSelectHomeCity: (city: string) => void;
  onUseCurrentLocation: () => void;
  onDismiss: () => void;
  isLocating: boolean;
}

/**
 * Shown on first visit so the user can choose their home city or explicitly
 * grant location permission instead of being prompted automatically.
 */
export function FirstTimeCityPrompt({
  onSelectHomeCity,
  onUseCurrentLocation,
  onDismiss,
  isLocating,
}: FirstTimeCityPromptProps) {
  const [cityInput, setCityInput] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = cityInput.trim();
    if (!trimmed) return;
    onSelectHomeCity(trimmed);
  };

  return (
    <Card className="border-primary/35 bg-primary/5">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
              <span>Welcome to SkyPulse! Choose your home city</span>
            </div>
            <p className="text-xs text-muted-foreground">
              We won&apos;t ask for your location automatically. Pick a default
              city below or click &ldquo;Use My Location&rdquo; whenever you
              want.
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1 sm:max-w-xs">
                <Compass className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  placeholder="Enter your city..."
                  className="h-9 pl-9 text-xs"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="submit" size="sm" disabled={!cityInput.trim()}>
                  Save Home City
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  disabled={isLocating}
                  onClick={onUseCurrentLocation}
                >
                  <LocateFixed
                    className={
                      isLocating ? "h-3.5 w-3.5 animate-spin" : "h-3.5 w-3.5"
                    }
                  />
                  Use My Location
                </Button>
              </div>
            </form>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-muted-foreground">
                Quick set:
              </span>
              {STARTER_CITIES.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => onSelectHomeCity(city)}
                  className="cursor-pointer rounded-full border border-border bg-background/80 px-2.5 py-0.5 text-[11px] text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onDismiss}
            aria-label="Dismiss welcome prompt"
            className="h-8 w-8 shrink-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
