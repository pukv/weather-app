import "./styles.css";

document.addEventListener("DOMContentLoaded", function () {
  // DOM Elements
  const weatherCity = document.querySelector(".weather__city");
  const weatherConditions = document.querySelector(".weather__conditions");
  const weatherTemp = document.querySelector(".weather__temp p");
  const realFeel = document.querySelector(".weather__realfeel");
  const weatherHumidity = document.querySelector(".weather__humidity");
  const weatherWind = document.querySelector(".weather__wind");
  const weatherPressure = document.querySelector(".weather__pressure");
  const weatherIcon = document.getElementById("weatherIcon");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const searchIcon = document.getElementById("searchIcon");
  const errorMessage = document.getElementById("errorMessage");
  const celsiusBtn = document.querySelector(".weather_unit_celsius");
  const fahrenheitBtn = document.querySelector(".weather_unit_farenheit");
  const searchWeatherBtn = document.querySelector(".search__button");
  const weatherSearchform = document.querySelector(".weather__searchform");

  let isCelsius = true;
  let currentData = null;

  const getWeather = async function (location) {
    try {
      clearError();
      showLoading();

      const response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=EQWR2BBGXUG7UXJKFRG2NQ95E&contentType=json`,
      );

      if (!response.ok) throw new Error(`City not found. Please try again.`);

      const data = await response.json();

      currentData = processWeatherData(data);
      renderWeather(currentData);
    } catch (err) {
      showError(`Error fetching weather data: ${err.message}`);
      console.error(err);
    }
  };

  const processWeatherData = function (weatherData) {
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
  };

  const renderWeather = function (data) {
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
  };

  const showLoading = function () {
    if (weatherConditions) weatherConditions.textContent = "Loading...";
    if (weatherTemp) weatherTemp.textContent = "--";
    if (realFeel) realFeel.textContent = "--";
    if (weatherHumidity) weatherHumidity.textContent = "--";
    if (weatherWind) weatherWind.textContent = "--";
    if (weatherPressure) weatherPressure.textContent = "--";
  };

  const showError = function (message) {
    if (errorMessage) {
      errorMessage.textContent = message;
      errorMessage.style.display = "block";
    }
  };

  const clearError = function () {
    if (errorMessage) {
      errorMessage.style.display = "none";
      errorMessage.textContent = "";
    }
  };

  const toggleUnit = function () {
    isCelsius = !isCelsius;

    if (currentData) {
      renderWeather(currentData);
    }

    if (celsiusBtn && fahrenheitBtn) {
      if (isCelsius) {
        celsiusBtn.classList.add("active");
        fahrenheitBtn.classList.remove("active");
      } else {
        fahrenheitBtn.classList.add("active");
        celsiusBtn.classList.remove("active");
      }
    }
  };

  // Event listeners
  if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (searchInput && searchInput.value.trim() !== "") {
        getWeather(searchInput.value.trim());
        searchInput.value = "";
      }
    });
  }

  if (searchIcon) {
    searchIcon.addEventListener("click", function () {
      if (searchInput && searchInput.value.trim() !== "") {
        getWeather(searchInput.value.trim());
        searchInput.value = "";
      }
    });
  }

  if (searchWeatherBtn) {
    searchWeatherBtn.addEventListener("click", function (e) {
      e.preventDefault(); // prevent form reload
      if (weatherSearchform && weatherSearchform.value.trim() !== "") {
        getWeather(weatherSearchform.value.trim());
        weatherSearchform.value = "";
      }
    });
  }

  if (celsiusBtn) {
    celsiusBtn.addEventListener("click", function () {
      if (!isCelsius) toggleUnit();
    });
  }

  if (fahrenheitBtn) {
    fahrenheitBtn.addEventListener("click", function () {
      if (isCelsius) toggleUnit();
    });
  }
});
