import { type NextRequest, NextResponse } from "next/server"

const GEMINI_API_KEY = "AIzaSyCAad9DVQ3Y0Kxku32JQypHQJhUjWBbrks"
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"

export async function POST(request: NextRequest) {
  try {
    const { message, language = "en" } = await request.json()

    const getLanguageInstruction = (lang: string) => {
      switch (lang) {
        case "hi":
          return "आपको हमेशा हिंदी में जवाब देना है। English में बिल्कुल भी जवाब न दें।"
        case "mr":
          return "तुम्ही नेहमी मराठीत उत्तर द्यावे. इंग्रजीत उत्तर देऊ नका."
        case "gu":
          return "તમારે હંમેશા ગુજરાતીમાં જવાબ આપવો જોઈએ. અંગ્રેજીમાં જવાબ આપશો નહીં."
        default:
          return "You must always respond in English only. Do not respond in Hindi or any other language."
      }
    }

    // Create agricultural context prompt
    const systemPrompt = `You are Agro Sahayak, an expert agricultural advisor for Indian farmers. 

IMPORTANT LANGUAGE INSTRUCTION: ${getLanguageInstruction(language)}

Provide practical, actionable advice about:
- Crop recommendations based on soil, season, and region
- Pest and disease identification and treatment
- Weather-based farming guidance
- Market prices and selling strategies
- Sustainable farming practices

Keep responses concise (2-3 sentences), practical, and farmer-friendly.

User question: ${message}`

    console.log("[v0] Making request to Gemini API with model: gemini-2.5-flash")

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: systemPrompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1000,
        },
      }),
    })

    console.log("[v0] Gemini API response status:", response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.log("[v0] Gemini API error response:", errorText)
      throw new Error(`Gemini API error: ${response.status}`)
    }

    const data = await response.json()
    console.log("[v0] Gemini API response data:", JSON.stringify(data, null, 2))

    let aiResponse =
      "I'm sorry, I couldn't process your question. Please try asking about crops, pests, weather, or market prices."

    if (data.candidates && data.candidates[0]) {
      const candidate = data.candidates[0]
      if (candidate.content && candidate.content.parts && candidate.content.parts[0]) {
        aiResponse = candidate.content.parts[0].text
      } else if (candidate.content && candidate.content.text) {
        aiResponse = candidate.content.text
      } else {
        console.log("[v0] No text content found in response, candidate structure:", JSON.stringify(candidate, null, 2))
      }
    }

    return NextResponse.json({ response: aiResponse })
  } catch (error) {
    console.error("Gemini API error:", error)
    return NextResponse.json({ error: "Failed to get AI response. Please try again." }, { status: 500 })
  }
}
