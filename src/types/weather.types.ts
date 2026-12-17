export interface Coordinates {
  lat: number;
  lon: number;
}

export type WeatherLocationQuery =
  | { type: "city"; city: string }
  | { type: "coords"; lat: number; lon: number };

export interface OpenWeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface OpenWeatherCurrentResponse {
  coord: Coordinates;
  weather: OpenWeatherCondition[];
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  visibility: number;
  wind: {
    speed: number;
    deg: number;
  };
  clouds: {
    all: number;
  };
  dt: number;
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
  timezone: number;
  id: number;
  name: string;
}

export interface OpenWeatherForecastEntry {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  weather: OpenWeatherCondition[];
  clouds: {
    all: number;
  };
  wind: {
    speed: number;
    deg: number;
  };
  pop: number;
  dt_txt: string;
}

export interface OpenWeatherForecastResponse {
  list: OpenWeatherForecastEntry[];
  city: {
    id: number;
    name: string;
    coord: Coordinates;
    country: string;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
}

export interface CurrentWeather {
  city: string;
  country: string;
  coords: Coordinates;
  temperature: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  humidity: number;
  pressure: number;
  windSpeedKmph: number;
  visibilityKm: number;
  cloudiness: number;
  conditionMain: string;
  conditionDescription: string;
  iconCode: string;
  sunrise: number;
  sunset: number;
  timezoneOffset: number;
  observedAt: number;
}

export interface ForecastItem {
  timestamp: number;
  temperature: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  humidity: number;
  pressure: number;
  windSpeedKmph: number;
  precipitationChance: number;
  conditionMain: string;
  conditionDescription: string;
  iconCode: string;
}

export interface WeatherForecast {
  city: string;
  country: string;
  timezoneOffset: number;
  items: ForecastItem[];
}
