import { useState, useEffect } from "react"
import weatherService from "../../services/weather"

const Nation = ({ name, capital, area, languages, flag }) => {
   const [weather, setWeather] = useState(null)

   useEffect(() => {
    if (!capital || capital.length === 0) return

    weatherService
      .getWeather(capital[0])
      .then(weatherData => {
        setWeather(weatherData)
      })
      .catch(error => {
        console.log('Weather request failed:', error)
      })
   }, [capital])

  return (
    <div>
      <h1>{name}</h1>
      <p>Capital {capital?.[0]}</p>
      <p>Area {area}</p>

      <h2>Languages</h2>
      <ul>
        {Object.values(languages).map(lang => 
          <li key={lang}>{lang}</li>
        )}
      </ul>
      <img src={flag} alt={`flag of ${name}`} />

      <h3>Weather in {capital?.[0]}</h3>
      {weather ? (
        <div>
          <p>Temperature {weather.main.temp}°C</p>
          <img 
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
            alt={weather.weather[0].description} 
          />
          <p>Wind {weather.wind.speed}m/s</p>
        </div>
      ) : (
        <p>Loading weather...</p>
      )}
    </div>
  )
}

export default Nation