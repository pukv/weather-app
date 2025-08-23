import { setCurrentData } from "./state.js";
import { clearError, showError, showLoading, renderWeather } from "./render.js";

const API_KEY = "EQWR2BBGXUG7UXJKFRG2NQ95E";

export async function getWeather(location) {
  try {
    clearError();
    showLoading();

    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=${API_KEY}&contentType=json`,
    );

    if (!response.ok) throw new Error("City not found. Please try again.");

    const data = await response.json();
    console.log("API Response:", data);

    const processed = processWeatherData(data);
    setCurrentData(processed);
    renderWeather(processed);
  } catch (err) {
    showError(`Error fetching weather data: ${err.message}`);
    console.error(err);
  }
}

function processWeatherData(weatherData) {
  return {
    address: weatherData.resolvedAddress || weatherData.address,
    conditions: weatherData.currentConditions.conditions,
    icon: weatherData.currentConditions.icon,
    temp: weatherData.currentConditions.temp,
    feelslike: weatherData.currentConditions.feelslike,
    humidity: weatherData.currentConditions.humidity,
    pressure: weatherData.currentConditions.pressure,
    windspeed: weatherData.currentConditions.windspeed,
  };
}
