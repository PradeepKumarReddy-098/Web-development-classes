//https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
//https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m

const searchForm = document.querySelector("#search-form");
const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search-btn");
const statusText = document.querySelector("#status");
const weatherCard = document.querySelector("#weather-card");
const cityName = document.querySelector("#city-name");
const temperature = document.querySelector("#temperature");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");

async function getCityLocation(city) {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`,
  );
  ``;
  if (!response.ok) {
    throw new Error("Location fetching is failed");
  }
  const data = await response.json();
  if (!data.results || !data.results.length === 0) {
    throw new Error(`City ${city} is not found`);
  }

  return data.results[0];
}

async function getWeather(latitude, longitude) {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`,
  );
  if (!response.ok) {
    console.log(response);
    throw new Error("Something went wrong while getting weather");
  }
  const data = await response.json();
  return data.current;
}

function displayWeather(weather, location) {
  cityName.textContent = location.name;
  temperature.textContent = weather.temperature_2m;
  humidity.textContent = weather.relative_humidity_2m;
  wind.textContent = weather.wind_speed_10m;
  statusText.classList.add("hidden");
  weatherCard.classList.remove("hidden");
}

async function searchWhether(e) {
  e.preventDefault();
  statusText.classList.remove("hidden");
  weatherCard.classList.add("hidden");
  const city = cityInput.value.trim();
  if (!city) {
    statusText.textContent = "City name should not be empty";
    statusText.classList.add("error");
    return;
  }
  statusText.textContent = "Loading....";
  statusText.classList.remove("error");
  searchBtn.disabled = true;
  try {
    const location = await getCityLocation(city);
    const weather = await getWeather(location.latitude, location.longitude);
    displayWeather(weather, location);
  } catch (error) {
    statusText.textContent = `${error.message}`;
    statusText.classList.add("error");
  } finally {
    searchBtn.disabled = false;
  }
}

searchForm.addEventListener("submit", searchWhether);
