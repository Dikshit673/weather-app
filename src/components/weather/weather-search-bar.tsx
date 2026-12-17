import { LocateFixed, Search, Star, X } from "lucide-react";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const QUICK_CITIES = ["New Delhi", "London", "Tokyo", "New York"] as const;

interface WeatherSearchBarProps {
  onSearchCity: (city: string) => void;
  onUseCurrentLocation: () => void;
  isLocating: boolean;
  isFetching: boolean;
  favoriteCities?: string[];
  onRemoveFavorite?: (city: string) => void;
}

export function WeatherSearchBar({
  onSearchCity,
  onUseCurrentLocation,
  isLocating,
  isFetching,
  favoriteCities = [],
  onRemoveFavorite,
}: WeatherSearchBarProps) {
  const [query, setQuery] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setValidationError("Please enter a city name.");
      return;
    }

    setValidationError(null);
    onSearchCity(trimmed);
    setQuery("");
  };

  return (
    <div className="space-y-3">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (validationError) setValidationError(null);
            }}
            placeholder="Search any city (e.g., Mumbai, Paris, Seattle)..."
            aria-label="Search city"
            className="pl-10"
          />
        </div>

        <div className="flex gap-2">
          <Button
            type="submit"
            disabled={isFetching}
            className="flex-1 sm:flex-initial"
          >
            <Search className="h-4 w-4" />
            Search
          </Button>
          <Button
            type="button"
            variant="secondary"
            disabled={isLocating}
            onClick={onUseCurrentLocation}
            title="Ask permission to use your current location"
          >
            <LocateFixed
              className={isLocating ? "h-4 w-4 animate-spin" : "h-4 w-4"}
            />
            <span className="hidden sm:inline">My Location</span>
          </Button>
        </div>
      </form>

      {validationError && (
        <p className="text-xs font-medium text-destructive">
          {validationError}
        </p>
      )}

      {favoriteCities.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            Favorites:
          </span>
          {favoriteCities.map((city) => (
            <div
              key={city}
              className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 text-xs text-primary"
            >
              <button
                type="button"
                onClick={() => onSearchCity(city)}
                className="cursor-pointer py-1 pl-3 pr-2 font-medium transition-opacity hover:opacity-80"
              >
                {city}
              </button>
              {onRemoveFavorite && (
                <button
                  type="button"
                  onClick={() => onRemoveFavorite(city)}
                  aria-label={`Remove ${city} from favorites`}
                  className="cursor-pointer rounded-r-full py-1 pr-2.5 pl-0.5 text-primary/70 transition-colors hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-muted-foreground">Popular:</span>
        {QUICK_CITIES.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => onSearchCity(city)}
            className="cursor-pointer rounded-full border border-border bg-secondary/70 px-3 py-1 text-xs text-secondary-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}
