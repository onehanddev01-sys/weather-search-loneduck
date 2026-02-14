const searchBtn = document.getElementById('search-btn')
const searchInput = document.getElementById('search-input')
const clearBtn = document.getElementById('clear-btn')

async function getWeather() {
    const API_KEY = '85bb65822395d488103b9d6c7c710d0b'

    const city = searchInput.value

    if (city === '') {
        alert('')
        return
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url)

        if (!response.ok) {
            alert('ไม่พบเมืองนี้')
            return
        }

        const weather = await response.json()
        displayWeather(weather);

    } catch (error) {
        return
    }
}

function displayWeather(weather) {
    const weatherDisplay = document.getElementById('weather-display')
    const cityName = document.getElementById('city-name')
    const temperature = document.getElementById('temperature')
    const feelLike = document.getElementById('feel-like')
    const weatherStat = document.getElementById('weather')
    const humidity = document.getElementById('humidity')
    const windSpeed = document.getElementById('wind-speed')
    const weatherImg = document.getElementById('weather-img')

    weatherDisplay.style.display = 'block'

    cityName.textContent = weather.name
    temperature.textContent = `${weather.main.temp} °C`
    feelLike.textContent = `${weather.main.feels_like} °C`
    weatherStat.textContent = weather.weather[0].main
    humidity.textContent = `${weather.main.humidity} %`
    windSpeed.textContent = `${weather.wind.speed} m/s`

    const icon = weather.weather[0].icon
    weatherImg.src = `https://openweathermap.org/img/wn/${icon}@2x.png`
}

function clearWeather() {
    searchInput.value = ''

    const weatherDisplay = document.getElementById('weather-display')
    weatherDisplay.style.display = 'none'
}

searchBtn.addEventListener('click', getWeather)
clearBtn.addEventListener('click', clearWeather)

searchInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        getWeather()
    }
})