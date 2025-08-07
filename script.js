// Get DOM elements
const cityInput = document.getElementById('city-input');
const getWeatherBtn = document.getElementById('get-weather-btn');
const weatherDisplay = document.getElementById('weather-display');

const apiKey = '9723f98c653705e01dea2b91f08f57e4'; 

// Event listener for the "Get Weather" button
getWeatherBtn.addEventListener('click', () => {
    const city = cityInput.value;
    if (city) {
        fetchWeather(city);
    } else {
        alert('Please enter a city name.');
    }
});

// Function to fetch weather data from the API
function fetchWeather(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    // Display a loading message
    weatherDisplay.innerHTML = '<p>Loading...</p>';

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('City not found. Please check the spelling.');
            }
            return response.json();
        })
        .then(data => {
            displayWeather(data);
        })
        .catch(error => {
            weatherDisplay.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
            console.error('Error fetching weather data:', error);
        });
}

// Function to display the fetched weather data on the page
function displayWeather(data) {
    // Clear previous content
    weatherDisplay.innerHTML = '';

    // Extract relevant data from the API response
    const cityName = data.name;
    const temperature = `${Math.round(data.main.temp)}°C`;
    const description = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    const humidity = `Humidity: ${data.main.humidity}%`;
    const windSpeed = `Wind: ${data.wind.speed.toFixed(1)} m/s`;

    // Create the HTML content to display
    const weatherHTML = `
        <h2>${cityName}</h2>
        <img class="weather-icon" src="http://openweathermap.org/img/wn/${iconCode}@2x.png" alt="${description}">
        <p class="temperature">${temperature}</p>
        <p class="description">${description}</p>
        <div class="weather-details">
            <p>${humidity}</p>
            <p>${windSpeed}</p>
        </div>
    `;

    // Inject the HTML into the display div
    weatherDisplay.innerHTML = weatherHTML;
}