"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, TrendingDown, Minus, MapPin, Calendar, RefreshCw } from "lucide-react"

interface MarketPrice {
  id: string
  commodity: string
  commodityHindi: string
  market: string
  state: string
  price: number
  unit: string
  change: number
  changePercent: number
  lastUpdated: string
  trend: "up" | "down" | "stable"
  quality: string
}

const marketData: MarketPrice[] = [
  {
    id: "1",
    commodity: "Wheat",
    commodityHindi: "गेहूं",
    market: "Delhi",
    state: "Delhi",
    price: 2100,
    unit: "quintal",
    change: 50,
    changePercent: 2.4,
    lastUpdated: "2 hours ago",
    trend: "up",
    quality: "FAQ",
  },
  {
    id: "2",
    commodity: "Rice",
    commodityHindi: "चावल",
    market: "Mumbai",
    state: "Maharashtra",
    price: 2800,
    unit: "quintal",
    change: -30,
    changePercent: -1.1,
    lastUpdated: "1 hour ago",
    trend: "down",
    quality: "Common",
  },
  {
    id: "3",
    commodity: "Mustard",
    commodityHindi: "सरसों",
    market: "Jaipur",
    state: "Rajasthan",
    price: 5500,
    unit: "quintal",
    change: 100,
    changePercent: 1.9,
    lastUpdated: "3 hours ago",
    trend: "up",
    quality: "FAQ",
  },
  {
    id: "4",
    commodity: "Cotton",
    commodityHindi: "कपास",
    market: "Ahmedabad",
    state: "Gujarat",
    price: 6200,
    unit: "quintal",
    change: 0,
    changePercent: 0,
    lastUpdated: "4 hours ago",
    trend: "stable",
    quality: "Medium",
  },
  {
    id: "5",
    commodity: "Sugarcane",
    commodityHindi: "गन्ना",
    market: "Lucknow",
    state: "Uttar Pradesh",
    price: 350,
    unit: "quintal",
    change: 10,
    changePercent: 2.9,
    lastUpdated: "1 hour ago",
    trend: "up",
    quality: "FAQ",
  },
  {
    id: "6",
    commodity: "Maize",
    commodityHindi: "मक्का",
    market: "Indore",
    state: "Madhya Pradesh",
    price: 1800,
    unit: "quintal",
    change: -25,
    changePercent: -1.4,
    lastUpdated: "2 hours ago",
    trend: "down",
    quality: "FAQ",
  },
  {
    id: "7",
    commodity: "Onion",
    commodityHindi: "प्याज",
    market: "Pune",
    state: "Maharashtra",
    price: 1200,
    unit: "quintal",
    change: 80,
    changePercent: 7.1,
    lastUpdated: "30 minutes ago",
    trend: "up",
    quality: "Medium",
  },
  {
    id: "8",
    commodity: "Potato",
    commodityHindi: "आलू",
    market: "Agra",
    state: "Uttar Pradesh",
    price: 800,
    unit: "quintal",
    change: -20,
    changePercent: -2.4,
    lastUpdated: "1 hour ago",
    trend: "down",
    quality: "FAQ",
  },
]

export default function MarketPrices() {
  const [selectedState, setSelectedState] = useState<string>("")
  const [selectedCommodity, setSelectedCommodity] = useState<string>("")
  const [filteredData, setFilteredData] = useState<MarketPrice[]>(marketData)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const states = [...new Set(marketData.map((item) => item.state))].sort()
  const commodities = [...new Set(marketData.map((item) => item.commodity))].sort()

  useEffect(() => {
    let filtered = marketData

    if (selectedState) {
      filtered = filtered.filter((item) => item.state === selectedState)
    }

    if (selectedCommodity) {
      filtered = filtered.filter((item) => item.commodity === selectedCommodity)
    }

    setFilteredData(filtered)
  }, [selectedState, selectedCommodity])

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-500" />
      case "stable":
        return <Minus className="w-4 h-4 text-gray-500" />
      default:
        return <Minus className="w-4 h-4 text-gray-500" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-600"
      case "down":
        return "text-red-600"
      case "stable":
        return "text-gray-600"
      default:
        return "text-gray-600"
    }
  }

  const refreshPrices = () => {
    setIsRefreshing(true)
    // Simulate API refresh
    setTimeout(() => {
      setIsRefreshing(false)
    }, 2000)
  }

  const clearFilters = () => {
    setSelectedState("")
    setSelectedCommodity("")
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-chart-1" />
            <div>
              <h2 className="text-lg font-semibold text-foreground">Market Prices</h2>
              <p className="text-sm text-muted-foreground">Live commodity rates</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={refreshPrices} disabled={isRefreshing}>
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      <MapPin className="w-4 h-4 inline mr-1" />
                      State
                    </label>
                    <Select value={selectedState} onValueChange={setSelectedState}>
                      <SelectTrigger>
                        <SelectValue placeholder="All States" />
                      </SelectTrigger>
                      <SelectContent>
                        {states.map((state) => (
                          <SelectItem key={state} value={state}>
                            {state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Commodity</label>
                    <Select value={selectedCommodity} onValueChange={setSelectedCommodity}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Crops" />
                      </SelectTrigger>
                      <SelectContent>
                        {commodities.map((commodity) => (
                          <SelectItem key={commodity} value={commodity}>
                            {commodity}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                {(selectedState || selectedCommodity) && (
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Market Summary */}
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-lg font-bold text-green-600">
                  {filteredData.filter((item) => item.trend === "up").length}
                </div>
                <div className="text-xs text-muted-foreground">Rising</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-lg font-bold text-red-600">
                  {filteredData.filter((item) => item.trend === "down").length}
                </div>
                <div className="text-xs text-muted-foreground">Falling</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-lg font-bold text-gray-600">
                  {filteredData.filter((item) => item.trend === "stable").length}
                </div>
                <div className="text-xs text-muted-foreground">Stable</div>
              </CardContent>
            </Card>
          </div>

          {/* Price List */}
          <div className="space-y-3">
            {filteredData.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {item.commodity} ({item.commodityHindi})
                      </h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        <span>
                          {item.market}, {item.state}
                        </span>
                        <Badge variant="secondary" className="text-xs">
                          {item.quality}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-foreground">₹{item.price.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">per {item.unit}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getTrendIcon(item.trend)}
                      <span className={`text-sm font-medium ${getTrendColor(item.trend)}`}>
                        {item.change > 0 ? "+" : ""}
                        {item.change} ({item.changePercent > 0 ? "+" : ""}
                        {item.changePercent}%)
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{item.lastUpdated}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredData.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No prices found</h3>
                <p className="text-muted-foreground mb-4">Try adjusting your filters to see more results.</p>
                <Button onClick={clearFilters} variant="outline">
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Disclaimer */}
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground text-center">
                Prices are indicative and may vary. Please verify with local markets before making decisions. Data
                sourced from various agricultural market committees.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
