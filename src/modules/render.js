import {
  weatherCity,
  weatherConditions,
  weatherTemp,
  realFeel,
  weatherHumidity,
  weatherWind,
  weatherPressure,
  weatherIcon,
  errorMessage,
  celsiusBtn,
  fahrenheitBtn,
} from "./dom.js";
import { isCelsius } from "./state.js";

export function renderWeather(data) {
  console.log("Rendering data:", data);

  if (weatherCity)
    weatherCity.textContent = `${data.address[0].toUpperCase()}${data.address.slice(1)}`;
  if (weatherConditions) weatherConditions.textContent = data.conditions;

  if (isCelsius) {
    if (weatherTemp)
      weatherTemp.textContent = `Temperature: ${Math.round(data.temp)}°C`;
    if (realFeel) realFeel.textContent = `${Math.round(data.feelslike)}°C`;
  } else {
    if (weatherTemp)
      weatherTemp.textContent = `Temperature: ${Math.round((data.temp * 9) / 5 + 32)}°F`;
    if (realFeel)
      realFeel.textContent = `${Math.round((data.feelslike * 9) / 5 + 32)}°F`;
  }

  if (weatherHumidity) weatherHumidity.textContent = `${data.humidity}%`;
  if (weatherWind) weatherWind.textContent = `${data.windspeed} km/h`;
  if (weatherPressure) weatherPressure.textContent = `${data.pressure} hPa`;

  if (weatherIcon) {
    weatherIcon.src = `./images/${data.icon}.png`;
    weatherIcon.alt = data.conditions;
  }

  updateUnitButtons();
}

export function showLoading() {
  if (weatherConditions) weatherConditions.textContent = "Loading...";
  if (weatherTemp) weatherTemp.textContent = "--";
  if (realFeel) realFeel.textContent = "--";
  if (weatherHumidity) weatherHumidity.textContent = "--";
  if (weatherWind) weatherWind.textContent = "--";
  if (weatherPressure) weatherPressure.textContent = "--";
}

export function showError(message) {
  if (errorMessage) {
    errorMessage.textContent = message;
    errorMessage.style.display = "block";
  }
}

export function clearError() {
  if (errorMessage) {
    errorMessage.style.display = "none";
    errorMessage.textContent = "";
  }
}

export function updateUnitButtons() {
  if (celsiusBtn && fahrenheitBtn) {
    if (isCelsius) {
      celsiusBtn.classList.add("active");
      fahrenheitBtn.classList.remove("active");
    } else {
      fahrenheitBtn.classList.add("active");
      celsiusBtn.classList.remove("active");
    }
  }
}
