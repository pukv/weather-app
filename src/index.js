import "./styles.css";

// Fetch weather data
const getWeather = async function (location) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=EQWR2BBGXUG7UXJKFRG2NQ95E&contentType=json`,
    );

    if (!response.ok) throw new Error("City not found, please try again.");

    const data = await response.json();
    console.log("API response:", data);
  } catch (err) {
    console.error(err);
  }
};
