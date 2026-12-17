import axios from "axios";

const OPENWEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5";

/**
 * Shared Axios instance configured for OpenWeatherMap REST endpoints.
 */
export const weatherApiClient = axios.create({
  baseURL: OPENWEATHER_BASE_URL,
  timeout: 10_000,
  params: {
    units: "metric",
  },
});

weatherApiClient.interceptors.request.use((config) => {
  const apiKey = import.meta.env.VITE_MY_API_KEY;
  if (!apiKey) {
    return Promise.reject(
      new Error(
        "Missing VITE_MY_API_KEY in .env. Copy .env.example to .env and add your OpenWeatherMap API key.",
      ),
    );
  }

  config.params = {
    ...config.params,
    appid: apiKey,
  };

  return config;
});

/**
 * Extracts a user-friendly error message from Axios or standard errors.
 */
export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    if (error.response?.status === 404) {
      return "City not found. Please check the spelling and try again.";
    }
    if (error.response?.status === 401) {
      return "Invalid API key. Please verify VITE_MY_API_KEY in your .env file.";
    }
    return (
      error.response?.data?.message ||
      error.message ||
      "Unable to reach the weather service."
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred while fetching weather data.";
}
