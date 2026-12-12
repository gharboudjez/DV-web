const api = "79990fe19da7dd5c10794badb7bc9903";
const weatherForm = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const getWeatherButton = document.getElementById("get-weather-btn");
const weatherResult = document.getElementById("weather-result");
const loadingMessage = document.getElementById("loading-message");
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("theme-light");
  themeToggle.textContent = isLight ? "☾ Dark mode" : "☀ Light mode";
  themeToggle.setAttribute(
    "aria-label",
    `Switch to ${isLight ? "dark" : "light"} mode`,
  );
});

weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();

  if (!city) {
    showError("Please enter a city name.");
    cityInput.focus();
    return;
  }

  getWeatherButton.disabled = true;
  getWeatherButton.textContent = "Loading...";
  loadingMessage.classList.remove("is-error");
  loadingMessage.textContent = `Getting the latest weather for ${city}...`;

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city,
      )}&appid=${api}&units=metric`,
    );
    const data = await response.json();

    if (!response.ok) {
      if (response.status === 404) {
        cityInput.focus();
        cityInput.select();
        throw new Error("City not found. Check the spelling and try again.");
      }
      if (response.status === 401) {
        throw new Error("The weather API key was rejected. Check the API key.");
      }
      throw new Error(data.message || `Request failed (${response.status}).`);
    }

    const temperature = data.main.temp;
    const weatherTone =
      temperature < 15
        ? "weather-cold"
        : temperature >= 25
          ? "weather-hot"
          : "weather-mild";

    document.getElementById("city-name").textContent = data.name;
    document.getElementById("temp-value").textContent = Math.round(
      temperature,
    );
    document.getElementById("desc-value").textContent =
      data.weather[0].description;
    document.getElementById("humidity-value").textContent = data.main.humidity;
    document.getElementById("wind-value").textContent =
      data.wind.speed.toFixed(1);
    document.getElementById("weather-icon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherResult.classList.remove(
      "weather-cold",
      "weather-mild",
      "weather-hot",
    );
    weatherResult.classList.add(weatherTone);
    document.body.classList.remove(
      "weather-cold",
      "weather-mild",
      "weather-hot",
    );
    weatherResult.hidden = false;
    requestAnimationFrame(() => {
      weatherResult.classList.add("is-visible");
      document.body.classList.add(weatherTone);
    });
    loadingMessage.textContent = "";
    loadingMessage.classList.remove("is-error");
  } catch (error) {
    console.error("Error fetching weather data:", error);
    showError(
      error instanceof TypeError
        ? "Couldn't connect to the weather service. Check your internet connection and try again."
        : error.message,
    );
  } finally {
    getWeatherButton.disabled = false;
    getWeatherButton.textContent = "Get Weather";
  }
});

cityInput.addEventListener("input", () => {
  if (loadingMessage.classList.contains("is-error")) {
    loadingMessage.textContent = "";
    loadingMessage.classList.remove("is-error");
  }
});

function showError(message) {
  loadingMessage.classList.add("is-error");
  loadingMessage.textContent = message;
}
