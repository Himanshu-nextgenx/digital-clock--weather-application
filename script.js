let digitalClock = document.getElementById("clock-display")
setInterval(() => {
    let now = new Date()
    let hours = now.getHours()

    let minutes = now.getMinutes().toString().padStart(2,"0");
   
    let seconds = now.getSeconds().toString().padStart(2,"0");

digitalClock.innerText = `${hours}:${minutes}:${seconds} `
if (hours < 12) {
    // Morning hours (0 to 11)
    let displayHours = hours === 0 ? 12 : hours;  
    digitalClock.innerText = `${displayHours}:${minutes}:${seconds} AM`;
} else {
    // Afternoon / Evening hours (12 to 23)
    let displayHours = hours === 12 ? 12 : hours - 12;  
    digitalClock.innerText = `${displayHours}:${minutes}:${seconds} PM`;
}

}, 1000);

let weather = document.querySelector(".weather-info");
let locationEl = document.querySelector(".location");
let dateEl = document.querySelector(".date");
let tempEl = document.querySelector(".temperature");
let description = document.querySelector(".description")

let apiKey = "b7070b29cd8c106f1ee9c14994f60fe7";

// Define async function properly
async function fetchWeatherByLocation(lat, lon) {
    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`);
        const data = await res.json();

        const tempC = (data.main.temp - 273.15).toFixed(1);
        const condition = data.weather[0].main;
        const cityName = data.name;
        

        // Update DOM
        locationEl.innerText = cityName;
        tempEl.innerHTML = `${tempC}°C`;

        // Friendly suggestion
        let suggestion = "";
        if (condition.toLowerCase().includes("rain")) suggestion = "Carry umbrella ☂️";
        else if (condition.toLowerCase().includes("clear")) suggestion = "Wear sunglasses 😎";
        else if (condition.toLowerCase().includes("cloud")) suggestion = "Might be cloudy ☁️";

        description.innerText = `${condition} - ${suggestion}`;

    } catch(err) {
        console.error(err);
        locationEl.innerText = "-";
        tempEl.innerText = "-";
        weather.innerText = "Weather data not available";
    }
}

function getLocationAndFetchWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                // Fetch first time
                fetchWeatherByLocation(lat, lon);

                // Refresh every 10 minutes
                setInterval(() => fetchWeatherByLocation(lat, lon), 600000);
            },
            (error) => {
                console.error(error);
                weather.innerText = "Unable to get your location";
            }
        );
    } else {
        weather.innerText = "Geolocation is not supported by your browser";
    }
}

// Initialize
getLocationAndFetchWeather();
