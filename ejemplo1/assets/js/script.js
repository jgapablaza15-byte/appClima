const inputBox = document.querySelector(".search-bar input");
const searchBtn = document.querySelector(".search-bar button");
const weatherIcon = document.querySelector(".weather-icon");
const weather = document.querySelector(".weather");
const errorMessage = document.querySelector(".error");

const apiKey = "1e5c72574a92f498098bc234ae555aae";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function checkWeather(city) {
  const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);

  if (response.status === 404) {
    errorMessage.style.display = "block";
    weather.style.display = "none";
    return;
  }

  const data = await response.json();
  updateWeatherUI(data);
}

function updateWeatherUI(data) {
  document.querySelector(".temp").innerHTML =
    `${Math.round(data.main.temp)}&deg;C`;
  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".humidity").innerHTML =
    `${data.main.humidity}%`;
  document.querySelector(".wind").innerHTML =
    `${data.wind.speed} km/h`;

  const weatherIcons = {
    Clear: "assets/img/sol.jpg",
    Clouds: "assets/img/nubes.jpg",
    Rain: "assets/img/lluvia.jpg",
    Snow: "assets/img/nieve.jpg",
    Drizzle: "assets/img/drizzle.png",
    Mist: "assets/img/mist.jpg",
  };

  const condition = data.weather[0].main;
  weatherIcon.src = weatherIcons[condition] || "assets/img/sol.jpg";

  errorMessage.style.display = "none";
  weather.style.display = "block";
}

searchBtn.addEventListener("click", () => {
  if (inputBox.value.trim() === "") {
    errorMessage.style.display = "block";
    weather.style.display = "none";
    return;
  }
  checkWeather(inputBox.value);
});