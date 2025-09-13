"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Sprout, Bug, TrendingUp, Cloud, Home, Menu, Info } from "lucide-react"
import AboutUs from "@/components/about-us"
import Chatbot from "@/components/chatbot"
import CropRecommendations from "@/components/crop-recommendations"
import PestDetection from "@/components/pest-detection"
import MarketPrices from "@/components/market-prices"
import WeatherForecast from "@/components/weather-forecast"

export default function AgroSahayakBot() {
  const [activeTab, setActiveTab] = useState("home")

  const features = [
    {
      id: "chat",
      title: "AI Assistant",
      description: "Get instant farming advice in your language",
      icon: MessageCircle,
      color: "bg-primary text-primary-foreground",
    },
    {
      id: "crops",
      title: "Crop Recommendations",
      description: "Find the best crops for your soil and season",
      icon: Sprout,
      color: "bg-secondary text-secondary-foreground",
    },
    {
      id: "pest",
      title: "Pest Detection",
      description: "Identify and treat crop diseases quickly",
      icon: Bug,
      color: "bg-accent text-accent-foreground",
    },
    {
      id: "market",
      title: "Market Prices",
      description: "Live market rates and price trends",
      icon: TrendingUp,
      color: "bg-chart-1 text-white",
    },
    {
      id: "weather",
      title: "Weather Forecast",
      description: "Plan your farming with accurate weather data",
      icon: Cloud,
      color: "bg-chart-2 text-white",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Sprout className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">Agro Sahayak</h1>
          </div>
          
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto h-[calc(100vh-140px)]">
        {activeTab === "home" && (
          <div className="p-4 space-y-6">
            {/* Welcome Section */}
            <div className="text-center py-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Welcome, Farmer!</h2>
              <p className="text-muted-foreground">Your smart farming companion for better crops and higher yields</p>
            </div>

            {/* Quick Stats */}
            
            {/* Features Grid */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Features</h3>
              <div className="grid gap-4">
                {features.map((feature) => {
                  const Icon = feature.icon
                  return (
                    <Card
                      key={feature.id}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => setActiveTab(feature.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${feature.color}`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground">{feature.title}</h4>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === "chat" && <Chatbot />}
        {activeTab === "crops" && <CropRecommendations />}
        {activeTab === "pest" && <PestDetection />}
        {activeTab === "market" && <MarketPrices />}
        {activeTab === "weather" && <WeatherForecast />}

  {activeTab === "about" && <AboutUs />}
  </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="max-w-md mx-auto px-4 py-2">
          <div className="flex justify-around">
            <Button
              variant={activeTab === "home" ? "default" : "ghost"}
              size="sm"
              className="flex-col h-auto py-2 px-3"
              onClick={() => setActiveTab("home")}
            >
              <Home className="w-5 h-5 mb-1" />
              <span className="text-xs">Home</span>
            </Button>
            <Button
              variant={activeTab === "chat" ? "default" : "ghost"}
              size="sm"
              className="flex-col h-auto py-2 px-3"
              onClick={() => setActiveTab("chat")}
            >
              <MessageCircle className="w-5 h-5 mb-1" />
              <span className="text-xs">Chat</span>
            </Button>
            <Button
              variant={activeTab === "crops" ? "default" : "ghost"}
              size="sm"
              className="flex-col h-auto py-2 px-3"
              onClick={() => setActiveTab("crops")}
            >
              <Sprout className="w-5 h-5 mb-1" />
              <span className="text-xs">Crops</span>
            </Button>
            <Button
              variant={activeTab === "market" ? "default" : "ghost"}
              size="sm"
              className="flex-col h-auto py-2 px-3"
              onClick={() => setActiveTab("market")}
            >
              <TrendingUp className="w-5 h-5 mb-1" />
              <span className="text-xs">Market</span>
            </Button>
            <Button
              variant={activeTab === "about" ? "default" : "ghost"}
              size="sm"
              className="flex-col h-auto py-2 px-3"
              onClick={() => setActiveTab("about")}
            >
              <Menu className="w-5 h-5 mb-1" />
              <span className="text-xs">More</span>
            </Button>
          </div>
        </div>
      </nav>
    </div>
  )
}
