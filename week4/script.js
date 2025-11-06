// document.getElementById('city').addEventListener('input', function () {
//     var city = this.value;
//     getWeather(city);
//   });
  
//   async function getWeather() {
//     try {
//         var city = document.getElementById('city').value;
//         console.log('city name:', city);
  
//         const response = await axios.get('https://api.openweathermap.org/data/2.5/forecast', {
//             params: {
//                 q: city,
//                 appid: '54a57bc234ad752a4f59e59cd372201d',
//                 units: 'metric'
//             },
//         });
//         const currentTemperature = response.data.list[0].main.temp;
  
//         document.querySelector('.weather-temp').textContent = Math.round(currentTemperature) + 'ºC';
  
//         const forecastData = response.data.list;
  
//         const dailyForecast = {};
//         forecastData.forEach((data) => {
//             const day = new Date(data.dt * 1000).toLocaleDateString('en-US', { weekday: 'long' });
//             if (!dailyForecast[day]) {
//                 dailyForecast[day] = {
//                     minTemp: data.main.temp_min,
//                     maxTemp: data.main.temp_max,
//                     description: data.weather[0].description,
//                     humidity: data.main.humidity,
//                     windSpeed: data.wind.speed,
//                     icon: data.weather[0].icon,
  
  
//                 };
//             } else {
//                 dailyForecast[day].minTemp = Math.min(dailyForecast[day].minTemp, data.main.temp_min);
//                 dailyForecast[day].maxTemp = Math.max(dailyForecast[day].maxTemp, data.main.temp_max);
//             }
//         });
  
//         document.querySelector('.date-dayname').textContent = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  
//         const date = new Date().toUTCString();
//         const extractedDateTime = date.slice(5, 16);
//         document.querySelector('.date-day').textContent = extractedDateTime.toLocaleString('en-US');
  
//         const currentWeatherIconCode = dailyForecast[new Date().toLocaleDateString('en-US', { weekday: 'long' })].icon;
//         const weatherIconElement = document.querySelector('.weather-icon');
//         weatherIconElement.innerHTML = getWeatherIcon(currentWeatherIconCode);
  
//         document.querySelector('.location').textContent = response.data.city.name;
//         document.querySelector('.weather-desc').textContent = dailyForecast[new Date().toLocaleDateString('en-US', { weekday: 'long' })].description.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  
//         document.querySelector('.humidity .value').textContent = dailyForecast[new Date().toLocaleDateString('en-US', { weekday: 'long' })].humidity + ' %';
//         document.querySelector('.wind .value').textContent = dailyForecast[new Date().toLocaleDateString('en-US', { weekday: 'long' })].windSpeed + ' m/s';
  
  
//         const dayElements = document.querySelectorAll('.day-name');
//         const tempElements = document.querySelectorAll('.day-temp');
//         const iconElements = document.querySelectorAll('.day-icon');
  
//         dayElements.forEach((dayElement, index) => {
//             const day = Object.keys(dailyForecast)[index];
//             const data = dailyForecast[day];
//             dayElement.textContent = day;
//             tempElements[index].textContent = `${Math.round(data.minTemp)}º / ${Math.round(data.maxTemp)}º`;
//             iconElements[index].innerHTML = getWeatherIcon(data.icon);
//         });
  
//     } catch (error) {
//         console.error('Error fetching weather data:', error.message);
//     }
//   }
  
//   function getWeatherIcon(iconCode) {
//     const iconBaseUrl = 'https://openweathermap.org/img/wn/';
//     const iconSize = '@2x.png';
//     return `<img src="${iconBaseUrl}${iconCode}${iconSize}" alt="Weather Icon">`;
//   }
  
//   document.addEventListener("DOMContentLoaded", function () {
//     getWeather();
//     setInterval(getWeather, 900000);
//   });

// const apiKey = "54a57bc234ad752a4f59e59cd372201d";
// const btn = document.getElementById("getWeather");

// btn.addEventListener("click", async () => {
//   const city = document.getElementById("city").value.trim();
//   if (!city) return alert("Please enter a city name.");
//   await getWeather(city);
// });

// const getWeather = async (city) => {
//   try {
//     const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
//     const response = await fetch(url);
//     const data = await response.json();

//     // Display current info
//     const current = data.list[0];
//     document.getElementById("location").textContent = data.city.name;
//     document.getElementById("description").textContent = current.weather[0].description;
//     document.getElementById("temp").textContent = current.main.temp.toFixed(1);
//     document.getElementById("humidity").textContent = current.main.humidity;
//     document.getElementById("wind").textContent = current.wind.speed;

//     // Prepare data for graph
//     const labels = data.list.slice(0, 8).map((item) =>
//       new Date(item.dt_txt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
//     );
//     const temps = data.list.slice(0, 8).map((item) => item.main.temp);

//     drawGraph(labels, temps);
//   } catch (err) {
//     console.error(err);
//     alert("Could not fetch weather data. Check city name!");
//   }
// };

// // Draw graph using Chart.js
// const drawGraph = (labels, temps) => {
//   const ctx = document.getElementById("tempChart").getContext("2d");
//   if (window.tempChart) window.tempChart.destroy(); // clear old chart

//   window.tempChart = new Chart(ctx, {
//     type: "line",
//     data: {
//       labels,
//       datasets: [
//         {
//           label: "Temperature (°C)",
//           data: temps,
//           borderColor: "#007BFF",
//           backgroundColor: "rgba(0,123,255,0.2)",
//           fill: true,
//           tension: 0.3,
//         },
//       ],
//     },
//     options: {
//       scales: {
//         y: { beginAtZero: false },
//       },
//     },
//   });
// };

// Function to fetch weather data
// async function getWeather() {
//   const city = document.getElementById('cityInput').value.trim();
//   if (!city) {
//     alert('Please enter a city name!');
//     return;
//   }

//   const apiKey = '54a57bc234ad752a4f59e59cd372201d'; // Replace with your OpenWeatherMap API key
//   const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

//   try {
//     const response = await fetch(url);
//     if (!response.ok) {
//       alert('City not found!');
//       return;
//     }

//     const data = await response.json();
//     displayWeather(data);
//     drawGraph(data);
//   } catch (error) {
//     console.error('Error fetching weather data:', error);
//     alert('Something went wrong. Please try again later.');
//   }
// }

// // Function to display weather info
// function displayWeather(data) {
//   const weatherDiv = document.getElementById('weatherResult');
//   weatherDiv.innerHTML = `
//     <h3>${data.name}</h3>
//     <p>${data.weather[0].description}</p>
//     <p><b>Temperature:</b> ${data.main.temp}°C</p>
//     <p><b>Humidity:</b> ${data.main.humidity}%</p>
//     <p><b>Wind:</b> ${data.wind.speed} m/s</p>
//   `;
// }

// // Function to draw temperature chart
// function drawGraph(data) {
//   const ctx = document.getElementById('tempChart').getContext('2d');

//   // ✅ FIXED: Safely destroy old chart if it exists
//   if (window.tempChart && typeof window.tempChart.destroy === 'function') {
//     window.tempChart.destroy();
//   }

//   // Dummy temperature variation data
//   const temps = [
//     data.main.temp - 2,
//     data.main.temp - 1,
//     data.main.temp,
//     data.main.temp + 1,
//     data.main.temp + 2
//   ];

//   const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

//   window.tempChart = new Chart(ctx, {
//     type: 'line',
//     data: {
//       labels: labels,
//       datasets: [{
//         label: 'Temperature (°C)',
//         data: temps,
//         borderColor: '#007bff',
//         backgroundColor: 'rgba(0, 123, 255, 0.2)',
//         fill: true,
//         tension: 0.4
//       }]
//     },
//     options: {
//       responsive: true,
//       plugins: {
//         legend: {
//           display: true,
//           labels: {
//             color: '#333'
//           }
//         }
//       },
//       scales: {
//         x: {
//           ticks: { color: '#333' }
//         },
//         y: {
//           ticks: { color: '#333' }
//         }
//       }
//     }
//   });
// }

document.getElementById('getWeather').addEventListener('click', getWeather);

async function getWeather() {
  const city = document.getElementById('city').value.trim();
  if (!city) {
    alert('Please enter a city name!');
    return;
  }

  const apiKey = '54a57bc234ad752a4f59e59cd372201d'; // ✅ Your API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      alert('City not found!');
      return;
    }

    const data = await response.json();
    displayWeather(data);
    drawGraph(data);
  } catch (error) {
    console.error('Error fetching weather data:', error);
    alert('Something went wrong. Please try again later.');
  }
}

function displayWeather(data) {
  document.getElementById('location').textContent = data.name;
  document.getElementById('description').textContent = data.weather[0].description;
  document.getElementById('temp').textContent = data.main.temp;
  document.getElementById('humidity').textContent = data.main.humidity;
  document.getElementById('wind').textContent = data.wind.speed;
}

function drawGraph(data) {
  const ctx = document.getElementById('tempChart').getContext('2d');

  // Safely destroy old chart
  if (window.tempChart && typeof window.tempChart.destroy === 'function') {
    window.tempChart.destroy();
  }

  const temps = [
    data.main.temp - 2,
    data.main.temp - 1,
    data.main.temp,
    data.main.temp + 1,
    data.main.temp + 2
  ];

  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

  window.tempChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Temperature (°C)',
        data: temps,
        borderColor: '#007bff',
        backgroundColor: 'rgba(0, 123, 255, 0.2)',
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: { color: '#333' }
        }
      },
      scales: {
        x: { ticks: { color: '#333' } },
        y: { ticks: { color: '#333' } }
      }
    }
  });
}
