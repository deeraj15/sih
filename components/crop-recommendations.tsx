"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sprout, Droplets, Thermometer, Calendar, TrendingUp, Info } from "lucide-react"

interface CropRecommendation {
  id: string
  name: string
  nameHindi: string
  season: string
  soilType: string[]
  waterRequirement: "Low" | "Medium" | "High"
  duration: string
  expectedYield: string
  marketPrice: string
  profitability: "Low" | "Medium" | "High"
  description: string
}

const cropDatabase: CropRecommendation[] = [
  {
    id: "1",
    name: "Wheat",
    nameHindi: "गेहूं",
    season: "Rabi",
    soilType: ["Loamy", "Clay"],
    waterRequirement: "Medium",
    duration: "120-150 days",
    expectedYield: "25-30 quintals/acre",
    marketPrice: "₹2,100/quintal",
    profitability: "High",
    description: "Ideal for winter season. Requires moderate water and gives good returns.",
  },
  {
    id: "2",
    name: "Rice",
    nameHindi: "चावल",
    season: "Kharif",
    soilType: ["Clay", "Loamy"],
    waterRequirement: "High",
    duration: "90-120 days",
    expectedYield: "20-25 quintals/acre",
    marketPrice: "₹2,800/quintal",
    profitability: "High",
    description: "Monsoon crop requiring abundant water. High market demand.",
  },
  {
    id: "3",
    name: "Mustard",
    nameHindi: "सरसों",
    season: "Rabi",
    soilType: ["Sandy", "Loamy"],
    waterRequirement: "Low",
    duration: "90-110 days",
    expectedYield: "8-12 quintals/acre",
    marketPrice: "₹5,500/quintal",
    profitability: "High",
    description: "Oil seed crop with low water requirement and high market value.",
  },
  {
    id: "4",
    name: "Cotton",
    nameHindi: "कपास",
    season: "Kharif",
    soilType: ["Black", "Loamy"],
    waterRequirement: "Medium",
    duration: "180-200 days",
    expectedYield: "15-20 quintals/acre",
    marketPrice: "₹6,200/quintal",
    profitability: "Medium",
    description: "Cash crop requiring warm climate and moderate irrigation.",
  },
  {
    id: "5",
    name: "Sugarcane",
    nameHindi: "गन्ना",
    season: "Annual",
    soilType: ["Loamy", "Clay"],
    waterRequirement: "High",
    duration: "12-18 months",
    expectedYield: "300-400 quintals/acre",
    marketPrice: "₹350/quintal",
    profitability: "Medium",
    description: "Long duration crop with high water requirement but steady income.",
  },
  {
    id: "6",
    name: "Maize",
    nameHindi: "मक्का",
    season: "Kharif",
    soilType: ["Sandy", "Loamy"],
    waterRequirement: "Medium",
    duration: "90-110 days",
    expectedYield: "18-22 quintals/acre",
    marketPrice: "₹1,800/quintal",
    profitability: "Medium",
    description: "Versatile crop suitable for various soil types and moderate water needs.",
  },
]

export default function CropRecommendations() {
  const [selectedSeason, setSelectedSeason] = useState<string>("")
  const [selectedSoilType, setSelectedSoilType] = useState<string>("")
  const [selectedWaterAvailability, setSelectedWaterAvailability] = useState<string>("")
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([])
  const [showResults, setShowResults] = useState(false)

  const getRecommendations = () => {
    let filtered = cropDatabase

    if (selectedSeason) {
      filtered = filtered.filter((crop) => crop.season === selectedSeason || crop.season === "Annual")
    }

    if (selectedSoilType) {
      filtered = filtered.filter((crop) => crop.soilType.includes(selectedSoilType))
    }

    if (selectedWaterAvailability) {
      const waterMap = { Low: ["Low"], Medium: ["Low", "Medium"], High: ["Low", "Medium", "High"] }
      const allowedWater = waterMap[selectedWaterAvailability as keyof typeof waterMap] || []
      filtered = filtered.filter((crop) => allowedWater.includes(crop.waterRequirement))
    }

    // Sort by profitability
    filtered.sort((a, b) => {
      const profitOrder = { High: 3, Medium: 2, Low: 1 }
      return profitOrder[b.profitability] - profitOrder[a.profitability]
    })

    setRecommendations(filtered)
    setShowResults(true)
  }

  const getProfitabilityColor = (profitability: string) => {
    switch (profitability) {
      case "High":
        return "bg-green-500 text-white"
      case "Medium":
        return "bg-yellow-500 text-white"
      case "Low":
        return "bg-red-500 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const getWaterColor = (requirement: string) => {
    switch (requirement) {
      case "High":
        return "text-blue-600"
      case "Medium":
        return "text-blue-400"
      case "Low":
        return "text-blue-300"
      default:
        return "text-gray-500"
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center gap-2">
          <Sprout className="w-6 h-6 text-primary" />
          <div>
            <h2 className="text-lg font-semibold text-foreground">Crop Recommendations</h2>
            <p className="text-sm text-muted-foreground">Find the best crops for your farm</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {!showResults ? (
          <div className="space-y-6">
            {/* Input Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tell us about your farm</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    Season
                  </label>
                  <Select value={selectedSeason} onValueChange={setSelectedSeason}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select farming season" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Kharif">Kharif (Monsoon - June to October)</SelectItem>
                      <SelectItem value="Rabi">Rabi (Winter - November to April)</SelectItem>
                      <SelectItem value="Zaid">Zaid (Summer - March to June)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    <Info className="w-4 h-4 inline mr-1" />
                    Soil Type
                  </label>
                  <Select value={selectedSoilType} onValueChange={setSelectedSoilType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your soil type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sandy">Sandy Soil</SelectItem>
                      <SelectItem value="Loamy">Loamy Soil</SelectItem>
                      <SelectItem value="Clay">Clay Soil</SelectItem>
                      <SelectItem value="Black">Black Soil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    <Droplets className="w-4 h-4 inline mr-1" />
                    Water Availability
                  </label>
                  <Select value={selectedWaterAvailability} onValueChange={setSelectedWaterAvailability}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select water availability" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low (Rain-fed only)</SelectItem>
                      <SelectItem value="Medium">Medium (Limited irrigation)</SelectItem>
                      <SelectItem value="High">High (Abundant irrigation)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={getRecommendations}
                  className="w-full"
                  disabled={!selectedSeason || !selectedSoilType || !selectedWaterAvailability}
                >
                  Get Crop Recommendations
                </Button>
              </CardContent>
            </Card>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Thermometer className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-sm font-medium">Current Season</div>
                  <div className="text-xs text-muted-foreground">Rabi (Winter)</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 text-secondary mx-auto mb-2" />
                  <div className="text-sm font-medium">Market Trend</div>
                  <div className="text-xs text-muted-foreground">Prices Rising</div>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Results Header */}
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Recommended Crops ({recommendations.length})</h3>
              <Button variant="outline" size="sm" onClick={() => setShowResults(false)}>
                New Search
              </Button>
            </div>

            {/* Recommendations List */}
            {recommendations.length > 0 ? (
              <div className="space-y-4">
                {recommendations.map((crop, index) => (
                  <Card key={crop.id} className="relative">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {crop.name} ({crop.nameHindi})
                          </h4>
                          <p className="text-sm text-muted-foreground">{crop.description}</p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          {index === 0 && (
                            <Badge variant="default" className="text-xs">
                              Best Match
                            </Badge>
                          )}
                          <Badge className={`text-xs ${getProfitabilityColor(crop.profitability)}`}>
                            {crop.profitability} Profit
                          </Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <span>{crop.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Droplets className={`w-4 h-4 ${getWaterColor(crop.waterRequirement)}`} />
                            <span>{crop.waterRequirement} Water</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Sprout className="w-4 h-4 text-green-600" />
                            <span>{crop.expectedYield}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-secondary" />
                            <span className="font-medium">{crop.marketPrice}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Sprout className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No crops found</h3>
                  <p className="text-muted-foreground mb-4">Try adjusting your search criteria for better results.</p>
                  <Button onClick={() => setShowResults(false)} variant="outline">
                    Try Again
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
