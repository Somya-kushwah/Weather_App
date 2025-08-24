// Select Elements
const app = document.querySelector('.weather-app');
const temp = document.querySelector('.temp');
const dateOutput = document.querySelector('.date');
const timeOutput = document.querySelector('.time');
const conditionOutput = document.querySelector('.condition');
const nameOutput = document.querySelector('.name');
const icon = document.querySelector('.icon');
const cloudOutput = document.querySelector('.cloud');
const windOutput = document.querySelector('.wind');
const humidityOutput = document.querySelector('.humidity');
const feelsOutput = document.querySelector('.feels');
const form = document.getElementById('locationInput');
const search = document.querySelector('.search');
const cities = document.querySelectorAll('.city');

// Default city
let cityInput = "London";

// City shortcuts
cities.forEach(city => {
  city.addEventListener('click', e => {
    cityInput = e.target.innerHTML;
    fetchWeatherData();
    app.style.opacity = "0";
  });
});

// Search form
form.addEventListener('submit', e => {
  e.preventDefault();
  if (search.value.trim().length === 0) {
    alert('Please type in a city name');
  } else {
    cityInput = search.value;
    fetchWeatherData();
    search.value = "";
    app.style.opacity = "0";
  }
});

// Helper: Day of week
function dayOfTheWeek(d, m, y) {
  const weekdays = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  return weekdays[new Date(`${y}-${m}-${d}`).getDay()];
}

// Background images
function setBackground(code, isDay) {
  const timeOfDay = isDay ? "day" : "night";
  let bg = "default.jpg";

  if (code === 1000) bg = "clear.jpg";
  else if ([1003,1006,1009,1030,1087,1135].includes(code)) bg = "cloudy.jpg";
  else if ([1063,1180,1183,1186,1189,1192,1195,1240,1243,1246].includes(code)) bg = "rain.jpg";
  else if ([1066,1069,1114,1117,1210,1213,1216,1219,1222,1225,1255,1258].includes(code)) bg = "snow.jpg";

  app.style.backgroundImage = `url(./images/${timeOfDay}/${bg})`;
}

// Fetch weather
function fetchWeatherData() {
  fetch(`https://api.weatherapi.com/v1/current.json?key=6bb7bb12a0fd4cac9c7160902250608&q=${cityInput}&aqi=yes`)
    .then(res => res.json())
    .then(data => {
      // Weather values
      temp.innerHTML = `${data.current.temp_c}&#176;`;
      conditionOutput.innerHTML = data.current.condition.text;
      nameOutput.innerHTML = data.location.name;
      icon.src = "https:" + data.current.condition.icon;

      // Date & Time
      const date = data.location.localtime;
      const y = parseInt(date.substr(0,4));
      const m = parseInt(date.substr(5,2));
      const d = parseInt(date.substr(8,2));
      const time = date.substr(11);
      dateOutput.innerHTML = `${dayOfTheWeek(d,m,y)} ${d}-${m}-${y}`;
      timeOutput.innerHTML = time;

      // Extra details
      cloudOutput.innerHTML = data.current.cloud + "%";
      windOutput.innerHTML = data.current.wind_kph + " km/h";
      humidityOutput.innerHTML = data.current.humidity + "%";
      feelsOutput.innerHTML = data.current.feelslike_c + "&#176;";

      // Set background
      setBackground(data.current.condition.code, data.current.is_day);

      app.style.opacity = "1";
    })
    .catch(() => {
      alert("City not found, please try again.");
      app.style.opacity = "1";
    });
}

// Initial load
fetchWeatherData();
app.style.opacity = "1";
