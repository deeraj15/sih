"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Send, Mic, MicOff, Volume2, Languages, Loader2 } from "lucide-react"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
  language?: string
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Namaste! I am your Agro Sahayak assistant powered by AI. I can help you with farming advice in Hindi, English, or your local language. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputText, setInputText] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState("en")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getAIResponse = async (userMessage: string): Promise<string> => {
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          language: currentLanguage,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get AI response")
      }

      const data = await response.json()
      return data.response || "I'm sorry, I couldn't process your question. Please try again."
    } catch (error) {
      console.error("Error getting AI response:", error)
      return "I'm experiencing technical difficulties. Please try again in a moment."
    }
  }

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentInput = inputText
    setInputText("")
    setIsLoading(true)

    try {
      const aiResponse = await getAIResponse(currentInput)

      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
    } catch (error) {
      const errorResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm sorry, I'm having trouble connecting right now. Please try again.",
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorResponse])
    } finally {
      setIsLoading(false)
    }
  }

  const handleVoiceInput = () => {
    setIsListening(!isListening)
    // In a real app, this would integrate with speech recognition API
    if (!isListening) {
      setTimeout(() => {
        setInputText("What crops should I plant this season?")
        setIsListening(false)
      }, 2000)
    }
  }

  const handleLanguageChange = () => {
    const languages = ["en", "hi", "mr", "gu"]
    const currentIndex = languages.indexOf(currentLanguage)
    const nextLanguage = languages[(currentIndex + 1) % languages.length]
    setCurrentLanguage(nextLanguage)
  }

  const getLanguageLabel = (lang: string) => {
    const labels = { en: "English", hi: "हिंदी", mr: "मराठी", gu: "ગુજરાતી" }
    return labels[lang as keyof typeof labels] || "English"
  }

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">AI Assistant</h2>
            <p className="text-sm text-muted-foreground">AI-powered farming advice</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleLanguageChange}
              className="flex items-center gap-1 bg-transparent"
            >
              <Languages className="w-4 h-4" />
              <span className="text-xs">{getLanguageLabel(currentLanguage)}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] ${message.sender === "user" ? "order-2" : "order-1"}`}>
              <Card className={`${message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-card"}`}>
                <CardContent className="p-3">
                  <p className="text-sm">{message.text}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span
                      className={`text-xs ${
                        message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    {message.sender === "bot" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        onClick={() => {
                          // In a real app, this would use text-to-speech
                          console.log("Speaking:", message.text)
                        }}
                      >
                        <Volume2 className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-[80%]">
              <Card className="bg-card">
                <CardContent className="p-3">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm text-muted-foreground">AI is thinking...</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-card border-t border-border p-4">
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your farming question..."
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              className="pr-12"
              disabled={isLoading}
            />
            <Button
              variant="ghost"
              size="sm"
              className={`absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0 ${
                isListening ? "text-red-500" : "text-muted-foreground"
              }`}
              onClick={handleVoiceInput}
              disabled={isLoading}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </Button>
          </div>
          <Button
            onClick={handleSendMessage}
            disabled={!inputText.trim() || isLoading}
            size="sm"
            className="h-10 w-10 p-0"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 mt-3">
          <Badge
            variant="secondary"
            className="cursor-pointer text-xs"
            onClick={() => setInputText("What crops should I plant this season?")}
          >
            Crop advice
          </Badge>
          <Badge
            variant="secondary"
            className="cursor-pointer text-xs"
            onClick={() => setInputText("How to control pests in my field?")}
          >
            Pest control
          </Badge>
          <Badge
            variant="secondary"
            className="cursor-pointer text-xs"
            onClick={() => setInputText("What are today's market prices?")}
          >
            Market prices
          </Badge>
          <Badge
            variant="secondary"
            className="cursor-pointer text-xs"
            onClick={() => setInputText("Weather forecast for farming")}
          >
            Weather
          </Badge>
        </div>
      </div>
    </div>
  )
}
