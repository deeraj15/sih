import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const lat = searchParams.get("lat")
    const lon = searchParams.get("lon")

    if (!lat || !lon) {
      return NextResponse.json({ error: "Latitude and longitude are required" }, { status: 400 })
    }

    const API_KEY = "e0344859c55dc7ca95a10d04836e3500"

    console.log("[v0] Fetching weather data for coordinates:", lat, lon)

    const weatherResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`,
    )

    if (!weatherResponse.ok) {
      console.log("[v0] Weather API error:", weatherResponse.status, weatherResponse.statusText)
      const errorText = await weatherResponse.text()
      console.log("[v0] Weather API error details:", errorText)
      throw new Error("Failed to fetch weather data")
    }

    const currentWeather = await weatherResponse.json()
    console.log("[v0] Current weather API response received successfully")

    const forecastResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`,
    )

    let forecastData = null
    if (forecastResponse.ok) {
      forecastData = await forecastResponse.json()
      console.log("[v0] Forecast API response received successfully")
    }

    // Get location name
    const locationResponse = await fetch(
      `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`,
    )

    let locationName = "Current Location"
    if (locationResponse.ok) {
      const locationData = await locationResponse.json()
      if (locationData.length > 0) {
        locationName = `${locationData[0].name}, ${locationData[0].state || locationData[0].country}`
      }
    }

    const transformedData = {
      location: locationName,
      current: {
        temperature: Math.round(currentWeather.main.temp),
        condition: currentWeather.weather[0].main,
        humidity: currentWeather.main.humidity,
        windSpeed: Math.round(currentWeather.wind.speed * 3.6), // Convert m/s to km/h
        visibility: Math.round((currentWeather.visibility || 10000) / 1000), // Convert m to km
        uvIndex: 0, // UV index not available in current weather API
        pressure: currentWeather.main.pressure,
        feelsLike: Math.round(currentWeather.main.feels_like),
      },
      forecast: forecastData ? generateForecastFromData(forecastData) : generateMockForecast(),
      alerts: [], // Alerts not available in free tier
      farmingAdvice: generateFarmingAdvice(currentWeather),
    }

    return NextResponse.json(transformedData)
  } catch (error) {
    console.error("[v0] Weather API error:", error)
    return NextResponse.json({ error: "Failed to fetch weather data" }, { status: 500 })
  }
}

function generateForecastFromData(forecastData: any) {
  const dailyForecasts = []
  const processedDates = new Set()

  for (const item of forecastData.list) {
    const date = new Date(item.dt * 1000)
    const dateString = date.toISOString().split("T")[0]

    if (!processedDates.has(dateString) && dailyForecasts.length < 7) {
      processedDates.add(dateString)

      const dayIndex = dailyForecasts.length
      dailyForecasts.push({
        date: dateString,
        day:
          dayIndex === 0
            ? "Today"
            : dayIndex === 1
              ? "Tomorrow"
              : date.toLocaleDateString("en-US", { weekday: "long" }),
        high: Math.round(item.main.temp_max),
        low: Math.round(item.main.temp_min),
        condition: item.weather[0].main,
        precipitation: Math.round((item.pop || 0) * 100),
        humidity: item.main.humidity,
        windSpeed: Math.round(item.wind.speed * 3.6),
      })
    }
  }

  return dailyForecasts
}

function generateMockForecast() {
  const days = ["Today", "Tomorrow", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain"]

  return days.map((day, index) => ({
    date: new Date(Date.now() + index * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    day,
    high: Math.round(25 + Math.random() * 10),
    low: Math.round(15 + Math.random() * 8),
    condition: conditions[Math.floor(Math.random() * conditions.length)],
    precipitation: Math.round(Math.random() * 60),
    humidity: Math.round(60 + Math.random() * 30),
    windSpeed: Math.round(5 + Math.random() * 15),
  }))
}

function generateFarmingAdvice(weatherData: any) {
  const current = weatherData.main
  const weather = weatherData.weather[0]

  let irrigation = "Monitor soil moisture and adjust irrigation based on weather conditions."
  let fieldWork = "Plan field activities according to weather conditions."
  let harvesting = "Check weather conditions before harvesting operations."
  let general = "Stay updated with weather forecasts for better farm management."

  // Check for rain conditions
  if (weather.main.includes("Rain") || weather.description.includes("rain")) {
    irrigation = "Reduce irrigation as rain is occurring. Ensure proper drainage."
    fieldWork = "Avoid heavy machinery operations during rainy periods. Plan indoor activities."
    harvesting = "Complete harvesting of ready crops before more rain to avoid damage."
  }

  // High temperature advice
  if (current.temp > 35) {
    general = "High temperatures detected. Ensure adequate water supply for crops and livestock."
    fieldWork = "Avoid field work during peak hours (11 AM - 4 PM). Work early morning or evening."
  }

  // High humidity advice
  if (current.humidity > 80) {
    general = "High humidity may increase disease risk. Monitor crops for fungal infections."
  }

  // Strong wind advice
  if (weatherData.wind && weatherData.wind.speed > 10) {
    fieldWork = "Strong winds detected. Secure loose materials and avoid spraying operations."
  }

  return { irrigation, fieldWork, harvesting, general }
}
