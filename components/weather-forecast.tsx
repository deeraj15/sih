"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  Wind,
  Droplets,
  Thermometer,
  Eye,
  MapPin,
  Calendar,
  AlertTriangle,
  Loader2,
} from "lucide-react"

interface WeatherData {
  location: string
  current: {
    temperature: number
    condition: string
    humidity: number
    windSpeed: number
    visibility: number
    uvIndex: number
    pressure: number
    feelsLike: number
  }
  forecast: {
    date: string
    day: string
    high: number
    low: number
    condition: string
    precipitation: number
    humidity: number
    windSpeed: number
  }[]
  alerts: {
    id: string
    type: "warning" | "advisory" | "watch"
    title: string
    description: string
    validUntil: string
  }[]
  farmingAdvice: {
    irrigation: string
    fieldWork: string
    harvesting: string
    general: string
  }
}

export default function WeatherForecast() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<"forecast" | "details" | "advice">("forecast")

  useEffect(() => {
    getCurrentLocationWeather()
  }, [])

  const getCurrentLocationWeather = async () => {
    setLoading(true)
    setError(null)

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        if (!navigator.geolocation) {
          reject(new Error("Geolocation is not supported by this browser"))
          return
        }

        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000, // 5 minutes
        })
      })

      const { latitude, longitude } = position.coords
      console.log("[v0] Got user location:", latitude, longitude)

      const response = await fetch(`/api/weather?lat=${latitude}&lon=${longitude}`)

      if (!response.ok) {
        throw new Error("Failed to fetch weather data")
      }

      const data = await response.json()
      console.log("[v0] Weather data received:", data)
      setWeatherData(data)
    } catch (err) {
      console.error("[v0] Weather fetch error:", err)
      setError(err instanceof Error ? err.message : "Failed to get weather data")
    } finally {
      setLoading(false)
    }
  }

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "clear":
      case "sunny":
        return <Sun className="w-8 h-8 text-yellow-500" />
      case "clouds":
      case "partly cloudy":
        return <Cloud className="w-8 h-8 text-gray-500" />
      case "rain":
      case "drizzle":
        return <CloudRain className="w-8 h-8 text-blue-500" />
      case "snow":
        return <CloudSnow className="w-8 h-8 text-blue-300" />
      default:
        return <Cloud className="w-8 h-8 text-gray-500" />
    }
  }

  const getSmallWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "clear":
      case "sunny":
        return <Sun className="w-5 h-5 text-yellow-500" />
      case "clouds":
      case "partly cloudy":
        return <Cloud className="w-5 h-5 text-gray-500" />
      case "rain":
      case "drizzle":
        return <CloudRain className="w-5 h-5 text-blue-500" />
      case "snow":
        return <CloudSnow className="w-5 h-5 text-blue-300" />
      default:
        return <Cloud className="w-5 h-5 text-gray-500" />
    }
  }

  const getAlertColor = (type: string) => {
    switch (type) {
      case "warning":
        return "bg-red-500 text-white"
      case "advisory":
        return "bg-yellow-500 text-white"
      case "watch":
        return "bg-blue-500 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col h-full items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Getting your location and weather data...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col h-full items-center justify-center p-4">
        <AlertTriangle className="w-8 h-8 text-red-500 mb-4" />
        <p className="text-red-500 text-center mb-4">{error}</p>
        <Button onClick={getCurrentLocationWeather}>Try Again</Button>
      </div>
    )
  }

  if (!weatherData) {
    return (
      <div className="flex flex-col h-full items-center justify-center">
        <p className="text-muted-foreground">No weather data available</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cloud className="w-6 h-6 text-chart-2" />
            <div>
              <h2 className="text-lg font-semibold text-foreground">Weather Forecast</h2>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="w-3 h-3" />
                <span>{weatherData.location}</span>
              </div>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={getCurrentLocationWeather}>
            Refresh
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {/* Weather Alerts */}
          {weatherData.alerts.length > 0 && (
            <div className="space-y-2">
              {weatherData.alerts.map((alert) => (
                <Card key={alert.id} className="border-l-4 border-l-red-500">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-foreground">{alert.title}</h4>
                          <Badge className={getAlertColor(alert.type)} variant="secondary">
                            {alert.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
                        <p className="text-xs text-muted-foreground">Valid until: {alert.validUntil}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Current Weather */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-4xl font-bold text-foreground">{weatherData.current.temperature}°C</div>
                  <div className="text-sm text-muted-foreground">Feels like {weatherData.current.feelsLike}°C</div>
                  <div className="text-sm font-medium text-foreground mt-1">{weatherData.current.condition}</div>
                </div>
                <div className="text-right">{getWeatherIcon(weatherData.current.condition)}</div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <Droplets className="w-4 h-4 text-blue-500 mx-auto mb-1" />
                  <div className="font-medium">{weatherData.current.humidity}%</div>
                  <div className="text-xs text-muted-foreground">Humidity</div>
                </div>
                <div className="text-center">
                  <Wind className="w-4 h-4 text-gray-500 mx-auto mb-1" />
                  <div className="font-medium">{weatherData.current.windSpeed} km/h</div>
                  <div className="text-xs text-muted-foreground">Wind</div>
                </div>
                <div className="text-center">
                  <Eye className="w-4 h-4 text-gray-500 mx-auto mb-1" />
                  <div className="font-medium">{weatherData.current.visibility} km</div>
                  <div className="text-xs text-muted-foreground">Visibility</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tab Navigation */}
          <div className="flex bg-muted rounded-lg p-1">
            <Button
              variant={activeTab === "forecast" ? "default" : "ghost"}
              size="sm"
              className="flex-1"
              onClick={() => setActiveTab("forecast")}
            >
              7-Day Forecast
            </Button>
            <Button
              variant={activeTab === "details" ? "default" : "ghost"}
              size="sm"
              className="flex-1"
              onClick={() => setActiveTab("details")}
            >
              Details
            </Button>
            <Button
              variant={activeTab === "advice" ? "default" : "ghost"}
              size="sm"
              className="flex-1"
              onClick={() => setActiveTab("advice")}
            >
              Farm Advice
            </Button>
          </div>

          {/* Tab Content */}
          {activeTab === "forecast" && (
            <div className="space-y-3">
              {weatherData.forecast.map((day, index) => (
                <Card key={index} className={index === 0 ? "ring-2 ring-primary" : ""}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {getSmallWeatherIcon(day.condition)}
                        <div>
                          <div className="font-medium text-foreground">{day.day}</div>
                          <div className="text-sm text-muted-foreground">{day.condition}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-foreground">
                          {day.high}° / {day.low}°
                        </div>
                        <div className="text-sm text-blue-500">{day.precipitation}% rain</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "details" && (
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Thermometer className="w-6 h-6 text-red-500 mx-auto mb-2" />
                  <div className="text-lg font-bold text-foreground">{weatherData.current.pressure}</div>
                  <div className="text-sm text-muted-foreground">Pressure (hPa)</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Sun className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                  <div className="text-lg font-bold text-foreground">{weatherData.current.uvIndex}</div>
                  <div className="text-sm text-muted-foreground">UV Index</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Droplets className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                  <div className="text-lg font-bold text-foreground">{weatherData.current.humidity}%</div>
                  <div className="text-sm text-muted-foreground">Humidity</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Wind className="w-6 h-6 text-gray-500 mx-auto mb-2" />
                  <div className="text-lg font-bold text-foreground">{weatherData.current.windSpeed}</div>
                  <div className="text-sm text-muted-foreground">Wind (km/h)</div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "advice" && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-blue-500" />
                    Irrigation Advice
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{weatherData.farmingAdvice.irrigation}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-green-500" />
                    Field Work
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{weatherData.farmingAdvice.fieldWork}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Sun className="w-5 h-5 text-yellow-500" />
                    Harvesting
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{weatherData.farmingAdvice.harvesting}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                    General Advice
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{weatherData.farmingAdvice.general}</p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
