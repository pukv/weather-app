const API_KEY = "EQWR2BBGXUG7UXJKFRG2NQ95E";
const BASE_URL =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

export async function fetchWeather(city) {
  try {
    const url = `${BASE_URL}${encodeURIComponent(
      city,
    )}?unitGroup=metric&key=${API_KEY}&contentType=json`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();

    return {
      city: data.resolvedAddress || data.address || city,
      conditions: data.currentConditions?.conditions ?? "",
      temp: data.currentConditions?.temp ?? null,
      feelslike: data.currentConditions?.feelslike ?? null,
      humidity: data.currentConditions?.humidity ?? null,
      windspeed: data.currentConditions?.windspeed ?? null,
      pressure: data.currentConditions?.pressure ?? null,
      icon: normalizeIcon(data.currentConditions?.icon),
    };
  } catch (error) {
    console.error("API error:", error);
    return null;
  }
}

function normalizeIcon(name) {
  if (!name) return "default";
  return String(name).trim().toLowerCase().replace(/\s+/g, "-");
}
