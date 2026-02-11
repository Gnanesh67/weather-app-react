import React, { useEffect, useState } from 'react'
import SearchBar from './SearchBar'
import ForecastDay from './ForecastDay'
import CurrentWeatherCard from './CurrentWeatherCard'

function WeatherPage() {

  const [currentWeather, setCurrentWeather] = useState(null)
  const [forecastData, setForecastData] = useState(null)
  const [city, setCity] = useState("Hyderabad")
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const apiKey = '1794b6f02e4fef0daa89e582d7edcb26'

  const fetchData = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      )

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
      )

      if (!currentRes.ok || !forecastRes.ok) {
        throw new Error("City not found")
      }

      const currentData = await currentRes.json()
      const forecastJson = await forecastRes.json()

      setCurrentWeather(currentData)
      setForecastData(forecastJson.list)

      console.log("Current weather:", currentData)
      console.log("Forecast data:", forecastJson.list)

    } catch (err) {
      setError(err.message)
      setCurrentWeather(null)
      setForecastData(null)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className='container'>
      <SearchBar city={city} setCity={setCity} onSearch={fetchData} />

      {isLoading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {currentWeather && <CurrentWeatherCard data={currentWeather} />}
      {forecastData && <ForecastDay data={forecastData} />}
    </div>
  )
}

export default WeatherPage
