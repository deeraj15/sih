"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Camera, Upload, Bug, AlertTriangle, CheckCircle, Leaf, Droplets } from "lucide-react"

interface PestDetectionResult {
  id: string
  pestName: string
  pestNameHindi: string
  confidence: number
  severity: "Low" | "Medium" | "High"
  affectedCrops: string[]
  symptoms: string[]
  treatment: string[]
  prevention: string[]
  organicSolution: string
}

const pestDatabase: PestDetectionResult[] = [
  {
    id: "1",
    pestName: "Aphids",
    pestNameHindi: "माहू",
    confidence: 92,
    severity: "Medium",
    affectedCrops: ["Wheat", "Mustard", "Pea"],
    symptoms: ["Yellowing leaves", "Sticky honeydew", "Curled leaves", "Stunted growth"],
    treatment: [
      "Spray neem oil solution (10ml per liter)",
      "Use insecticidal soap spray",
      "Apply systemic insecticide if severe",
    ],
    prevention: ["Regular field inspection", "Remove weeds around field", "Use yellow sticky traps"],
    organicSolution: "Mix neem oil with water and spray during evening hours. Repeat every 7 days.",
  },
  {
    id: "2",
    pestName: "Leaf Blight",
    pestNameHindi: "पत्ती झुलसा",
    confidence: 88,
    severity: "High",
    affectedCrops: ["Rice", "Wheat", "Maize"],
    symptoms: ["Brown spots on leaves", "Yellowing margins", "Premature leaf drop"],
    treatment: ["Apply copper-based fungicide", "Use Mancozeb spray (2g per liter)", "Remove infected plant parts"],
    prevention: ["Ensure proper drainage", "Avoid overhead irrigation", "Use resistant varieties"],
    organicSolution: "Spray Bordeaux mixture (1%) or use baking soda solution (5g per liter).",
  },
  {
    id: "3",
    pestName: "Whitefly",
    pestNameHindi: "सफेद मक्खी",
    confidence: 85,
    severity: "Medium",
    affectedCrops: ["Cotton", "Tomato", "Chili"],
    symptoms: ["White flying insects", "Yellow sticky honeydew", "Leaf yellowing"],
    treatment: ["Use yellow sticky traps", "Spray imidacloprid solution", "Apply neem-based insecticide"],
    prevention: ["Use reflective mulch", "Plant trap crops like marigold", "Regular monitoring"],
    organicSolution: "Spray garlic-chili extract or use neem oil with soap solution.",
  },
]

export default function PestDetection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [detectionResult, setDetectionResult] = useState<PestDetectionResult | null>(null)
  const [showResult, setShowResult] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
        setShowResult(false)
        setDetectionResult(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzeImage = () => {
    if (!selectedImage) return

    setIsAnalyzing(true)

    // Simulate AI analysis with random result
    setTimeout(() => {
      const randomPest = pestDatabase[Math.floor(Math.random() * pestDatabase.length)]
      setDetectionResult(randomPest)
      setIsAnalyzing(false)
      setShowResult(true)
    }, 3000)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High":
        return "bg-red-500 text-white"
      case "Medium":
        return "bg-yellow-500 text-white"
      case "Low":
        return "bg-green-500 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "High":
        return <AlertTriangle className="w-4 h-4" />
      case "Medium":
        return <Bug className="w-4 h-4" />
      case "Low":
        return <CheckCircle className="w-4 h-4" />
      default:
        return <Bug className="w-4 h-4" />
    }
  }

  const resetDetection = () => {
    setSelectedImage(null)
    setDetectionResult(null)
    setShowResult(false)
    setIsAnalyzing(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center gap-2">
          <Bug className="w-6 h-6 text-accent" />
          <div>
            <h2 className="text-lg font-semibold text-foreground">Pest Detection</h2>
            <p className="text-sm text-muted-foreground">Upload crop image for AI analysis</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {!showResult ? (
          <div className="space-y-6">
            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Upload Crop Image</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {!selectedImage ? (
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                        <Camera className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">Take or Upload Photo</h3>
                        <p className="text-sm text-muted-foreground">
                          Capture a clear image of affected leaves or plants
                        </p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button onClick={() => fileInputRef.current?.click()} className="w-full">
                          <Upload className="w-4 h-4 mr-2" />
                          Choose from Gallery
                        </Button>
                        <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="w-full">
                          <Camera className="w-4 h-4 mr-2" />
                          Take Photo
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative">
                      <img
                        src={selectedImage || "/placeholder.svg"}
                        alt="Selected crop"
                        className="w-full h-64 object-cover rounded-lg border border-border"
                      />
                      <Button variant="secondary" size="sm" className="absolute top-2 right-2" onClick={resetDetection}>
                        Change Image
                      </Button>
                    </div>

                    <Button onClick={analyzeImage} disabled={isAnalyzing} className="w-full">
                      {isAnalyzing ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                          Analyzing Image...
                        </>
                      ) : (
                        <>
                          <Bug className="w-4 h-4 mr-2" />
                          Analyze for Pests & Diseases
                        </>
                      )}
                    </Button>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </CardContent>
            </Card>

            {/* Tips Section */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Photography Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Take photos in good natural light</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Focus on affected leaves or plant parts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Keep the camera steady and close</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Include multiple affected areas if possible</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          detectionResult && (
            <div className="space-y-4">
              {/* Results Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Detection Results</h3>
                <Button variant="outline" size="sm" onClick={resetDetection}>
                  New Analysis
                </Button>
              </div>

              {/* Detection Result */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-semibold text-foreground">
                        {detectionResult.pestName} ({detectionResult.pestNameHindi})
                      </h4>
                      <p className="text-sm text-muted-foreground">Confidence: {detectionResult.confidence}%</p>
                    </div>
                    <Badge className={`${getSeverityColor(detectionResult.severity)} flex items-center gap-1`}>
                      {getSeverityIcon(detectionResult.severity)}
                      {detectionResult.severity} Risk
                    </Badge>
                  </div>

                  <div className="space-y-4">
                    {/* Affected Crops */}
                    <div>
                      <h5 className="font-medium text-foreground mb-2 flex items-center gap-2">
                        <Leaf className="w-4 h-4" />
                        Commonly Affects
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {detectionResult.affectedCrops.map((crop, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {crop}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Symptoms */}
                    <div>
                      <h5 className="font-medium text-foreground mb-2">Symptoms</h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {detectionResult.symptoms.map((symptom, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" />
                            {symptom}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Treatment */}
                    <div>
                      <h5 className="font-medium text-foreground mb-2">Treatment</h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {detectionResult.treatment.map((treatment, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2" />
                            {treatment}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Organic Solution */}
                    <div className="bg-green-50 dark:bg-green-950 p-3 rounded-lg">
                      <h5 className="font-medium text-foreground mb-2 flex items-center gap-2">
                        <Droplets className="w-4 h-4 text-green-600" />
                        Organic Solution
                      </h5>
                      <p className="text-sm text-green-700 dark:text-green-300">{detectionResult.organicSolution}</p>
                    </div>

                    {/* Prevention */}
                    <div>
                      <h5 className="font-medium text-foreground mb-2">Prevention Tips</h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {detectionResult.prevention.map((tip, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="w-full bg-transparent">
                  Save Report
                </Button>
                <Button className="w-full">Contact Expert</Button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  )
}
