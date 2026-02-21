import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Initialize Gemini
const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export async function POST(req: Request) {
    if (!genAI) {
        return NextResponse.json(
            { error: "Gemini API key not configured" },
            { status: 500 }
        );
    }

    try {
        const { prompt } = await req.json();

        if (!prompt) {
            return NextResponse.json(
                { error: "Prompt is required" },
                { status: 400 }
            );
        }

        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const systemPrompt = `
      Sei un esperto di innovazione e AI per aziende manifatturiere e di servizi.
      Il tuo compito è trasformare un'idea grezza di un utente in una proposta di sperimentazione AI strutturata.

      L'idea dell'utente è: "${prompt}"

      Genera una risposta in formato JSON valido con i seguenti campi:
      - title: Un titolo accattivante e professionale (max 50 caratteri)
      - icon: Un'emoji che rappresenta il concetto
      - description: Una descrizione chiara del valore di business (max 150 caratteri)
      - example: Un esempio concreto di applicazione (max 80 caratteri)

      Rispondi SOLAMENTE con il JSON puro, senza markdown o altro testo.
    `;

        const result = await model.generateContent(systemPrompt);
        const response = await result.response;
        const text = response.text();

        // Clean up markdown code blocks if present
        const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();

        try {
            const data = JSON.parse(cleanText);
            return NextResponse.json(data);
        } catch (parseError) {
            console.error("Error parsing JSON:", parseError);
            return NextResponse.json(
                { error: "Failed to parse AI response" },
                { status: 500 }
            );
        }

    } catch (error: any) {
        console.error("Error generating proposal:", error);
        return NextResponse.json(
            { error: error.message || "Failed to generate proposal" },
            { status: 500 }
        );
    }
}
