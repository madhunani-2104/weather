const apiKey = "7d1e68fa40dedf4e95329e99e6bd6875";

let isCelsius = true;
let currentTemp = 0;

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        currentTemp = data.main.temp;

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = `${currentTemp} °C`;
        document.getElementById("condition").innerText =
            data.weather[0].description.toUpperCase();

        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        getForecast(city);

    } catch (error) {
        alert(error.message);
    }
}

async function getForecast(city) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();
    const forecastDiv = document.getElementById("forecast");

    forecastDiv.innerHTML = "";

    for (let i = 0; i < data.list.length; i += 8) {
        const day = data.list[i];

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h4>${new Date(day.dt_txt).toDateString()}</h4>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
            <p>${day.main.temp} °C</p>
        `;

        forecastDiv.appendChild(card);
    }
}

function toggleUnit() {
    const tempEl = document.getElementById("temp");

    if (isCelsius) {
        const fahrenheit = (currentTemp * 9/5 + 32).toFixed(1);
        tempEl.innerText = `${fahrenheit} °F`;
    } else {
        tempEl.innerText = `${currentTemp} °C`;
    }

    isCelsius = !isCelsius;
}
