import icons from "./icons.js";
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
  if (!data) {
    showError("City not found");
    return;
  }
  clearError();

  if (weatherCity) weatherCity.textContent = capitalizeFirst(data.city ?? "—");
  if (weatherConditions) weatherConditions.textContent = data.conditions ?? "—";

  // Temperature + RealFeel with unit toggle
  if (weatherTemp) {
    const t = Number(data.temp);
    weatherTemp.textContent = Number.isFinite(t)
      ? `${Math.round(isCelsius ? t : toF(t))}°${isCelsius ? "C" : "F"}`
      : "—";
  }
  if (realFeel) {
    const rf = Number(data.feelslike);
    realFeel.textContent = Number.isFinite(rf)
      ? `${Math.round(isCelsius ? rf : toF(rf))}°${isCelsius ? "C" : "F"}`
      : "—";
  }

  if (weatherHumidity)
    weatherHumidity.textContent =
      data.humidity != null ? `${data.humidity}%` : "—";
  if (weatherWind)
    weatherWind.textContent =
      data.windspeed != null ? `${data.windspeed} km/h` : "—";
  if (weatherPressure)
    weatherPressure.textContent =
      data.pressure != null ? `${data.pressure} hPa` : "—";

  if (weatherIcon) {
    const key = (data.icon || "default").toLowerCase();
    weatherIcon.src = icons[key] || icons["default"] || "";
    weatherIcon.alt = data.conditions || key || "weather icon";
  }

  updateUnitButtons();
}

export function showError(message) {
  if (errorMessage) {
    errorMessage.textContent = message;
    errorMessage.style.display = "block";
  }
  // Also blank out the fields for clarity
  if (weatherConditions) weatherConditions.textContent = "—";
  if (weatherTemp) weatherTemp.textContent = "—";
  if (realFeel) realFeel.textContent = "—";
  if (weatherHumidity) weatherHumidity.textContent = "—";
  if (weatherWind) weatherWind.textContent = "—";
  if (weatherPressure) weatherPressure.textContent = "—";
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

// helpers
function toF(c) {
  return (c * 9) / 5 + 32;
}
function capitalizeFirst(str = "") {
  return str ? str[0].toUpperCase() + str.slice(1) : "";
}
