import {
  searchForm,
  searchInput,
  searchIcon,
  searchWeatherBtn,
  weatherSearchform,
  celsiusBtn,
  fahrenheitBtn,
} from "./dom.js";
import { fetchWeather } from "./api.js";
import {
  toggleUnitState,
  currentData,
  isCelsius,
  setCurrentData,
} from "./state.js";
import { renderWeather } from "./render.js";

export function initEvents() {
  if (searchForm) {
    searchForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = (searchInput?.value || "").trim();
      if (!q) return;
      await runQuery(q);
      searchInput.value = "";
    });
  }

  if (searchIcon) {
    searchIcon.addEventListener("click", async () => {
      const q = (searchInput?.value || "").trim();
      if (!q) return;
      await runQuery(q);
      searchInput.value = "";
    });
  }

  if (searchWeatherBtn) {
    searchWeatherBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      const q = (weatherSearchform?.value || "").trim();
      if (!q) return;
      await runQuery(q);
      weatherSearchform.value = "";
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

async function runQuery(q) {
  const data = await fetchWeather(q);
  setCurrentData(data);
  renderWeather(data);
}
