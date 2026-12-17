import { weatherApiClient } from "@/api/axios-client";
import { convertMpsToKmph } from "@/lib/utils";
import type {
  Coordinates,
  CurrentWeather,
  ForecastItem,
  OpenWeatherCurrentResponse,
  OpenWeatherForecastResponse,
  WeatherForecast,
} from "@/types/weather.types";

function mapCurrentWeatherResponse(
  data: OpenWeatherCurrentResponse,
): CurrentWeather {
  const primaryCondition = data.weather[0];

  return {
    city: data.name,
    country: data.sys.country,
    coords: data.coord,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    tempMin: Math.round(data.main.temp_min),
    tempMax: Math.round(data.main.temp_max),
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    windSpeedKmph: convertMpsToKmph(data.wind.speed),
    visibilityKm: Math.round((data.visibility ?? 0) / 1000),
    cloudiness: data.clouds.all,
    conditionMain: primaryCondition?.main ?? "Clear",
    conditionDescription: primaryCondition?.description ?? "clear sky",
    iconCode: primaryCondition?.icon ?? "01d",
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    timezoneOffset: data.timezone,
    observedAt: data.dt,
  };
}

function mapForecastResponse(
  data: OpenWeatherForecastResponse,
): WeatherForecast {
  const items: ForecastItem[] = data.list.map((entry) => {
    const condition = entry.weather[0];
    return {
      timestamp: entry.dt,
      temperature: Math.round(entry.main.temp),
      feelsLike: Math.round(entry.main.feels_like),
      tempMin: Math.round(entry.main.temp_min),
      tempMax: Math.round(entry.main.temp_max),
      humidity: entry.main.humidity,
      pressure: entry.main.pressure,
      windSpeedKmph: convertMpsToKmph(entry.wind.speed),
      precipitationChance: Math.round((entry.pop ?? 0) * 100),
      conditionMain: condition?.main ?? "Clear",
      conditionDescription: condition?.description ?? "clear sky",
      iconCode: condition?.icon ?? "01d",
    };
  });

  return {
    city: data.city.name,
    country: data.city.country,
    timezoneOffset: data.city.timezone,
    items,
  };
}

/**
 * Fetches current weather conditions for a city name.
 */
export async function fetchCurrentWeatherByCity(
  city: string,
): Promise<CurrentWeather> {
  const { data } = await weatherApiClient.get<OpenWeatherCurrentResponse>(
    "/weather",
    {
      params: { q: city.trim() },
    },
  );
  return mapCurrentWeatherResponse(data);
}

/**
 * Fetches current weather conditions for geographic coordinates.
 */
export async function fetchCurrentWeatherByCoords(
  coords: Coordinates,
): Promise<CurrentWeather> {
  const { data } = await weatherApiClient.get<OpenWeatherCurrentResponse>(
    "/weather",
    {
      params: { lat: coords.lat, lon: coords.lon },
    },
  );
  return mapCurrentWeatherResponse(data);
}

/**
 * Fetches 5-day / 3-hour weather forecast for a city name.
 */
export async function fetchForecastByCity(
  city: string,
): Promise<WeatherForecast> {
  const { data } = await weatherApiClient.get<OpenWeatherForecastResponse>(
    "/forecast",
    {
      params: { q: city.trim() },
    },
  );
  return mapForecastResponse(data);
}

/**
 * Fetches 5-day / 3-hour weather forecast for geographic coordinates.
 */
export async function fetchForecastByCoords(
  coords: Coordinates,
): Promise<WeatherForecast> {
  const { data } = await weatherApiClient.get<OpenWeatherForecastResponse>(
    "/forecast",
    {
      params: { lat: coords.lat, lon: coords.lon },
    },
  );
  return mapForecastResponse(data);
}
