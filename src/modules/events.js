import {
  searchForm,
  searchInput,
  searchIcon,
  searchWeatherBtn,
  weatherSearchform,
  celsiusBtn,
  fahrenheitBtn,
} from "./dom.js";
import { getWeather } from "./api.js";
import { toggleUnitState, currentData } from "./state.js";
import { renderWeather } from "./render.js";

export function initEvents() {
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (searchInput && searchInput.value.trim() !== "") {
        getWeather(searchInput.value.trim());
        searchInput.value = "";
      }
    });
  }

  if (searchIcon) {
    searchIcon.addEventListener("click", () => {
      if (searchInput && searchInput.value.trim() !== "") {
        getWeather(searchInput.value.trim());
        searchInput.value = "";
      }
    });
  }

  if (searchWeatherBtn) {
    searchWeatherBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (weatherSearchform && weatherSearchform.value.trim() !== "") {
        getWeather(weatherSearchform.value.trim());
        weatherSearchform.value = "";
      }
    });
  }

  if (celsiusBtn) {
    celsiusBtn.addEventListener("click", () => {
      if (!isCelsius) {
        toggleUnitState();
        if (currentData) renderWeather(currentData);
      }
    });
  }

  if (fahrenheitBtn) {
    fahrenheitBtn.addEventListener("click", () => {
      if (isCelsius) {
        toggleUnitState();
        if (currentData) renderWeather(currentData);
      }
    });
  }
}
