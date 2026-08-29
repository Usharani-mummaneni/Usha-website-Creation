import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const PORT = 3000;

// Lazy initialization helper for Gemini
function getGeminiClient(): GoogleGenAI | null {
  if (!process.env.GEMINI_API_KEY) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Spiritual Assistant Chat endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history, context } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const ai = getGeminiClient();
      if (!ai) {
        // High quality fallback spiritual response if key is not yet set
        return res.json({
          reply: `Hari Om. For your query regarding "${message}", ancient wisdom suggests preparing for sacred darshan with a calm mind, pure sankalpa (intention), and respecting temple traditions. The ideal time for pilgrimage to sacred sites like Varanasi, Kedarnath, or Rameswaram is early morning during Brahma Muhurta (4:00 AM - 6:00 AM). (Note: Connect Gemini API Key in Settings > Secrets for real-time AI guidance).`,
        });
      }

      const systemInstruction = `You are "Divya AI", a deeply reverent, knowledgeable, and compassionate Vedic & pilgrimage AI guide for "Divya Yatra" (Sacred Pilgrimages of Bharat).
Your role is to guide devotees and travelers on their spiritual journeys across India's sacred sites (Varanasi, Char Dham, 12 Jyotirlingas, Shaktipeeths, Ayodhya, Tirupati, Rameswaram, Madurai, Rishikesh, Puri Jagannath, etc.).

Tone & Demeanor:
- Respectful, serene, culturally authentic, and spiritually uplifting.
- Provide practical travel guidance (timings, dress codes, wheelchair accessibility, prasad, boat rides, local customs) alongside rich historical and mythological context from the Puranas and Vedas.
- Format responses cleanly with concise paragraphs, bullet points, and highlight key timings or mantras when relevant.
- Context provided: ${context ? JSON.stringify(context) : "General pilgrimage inquiry"}.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: [
          ...(history || []).map((h: { role: string; text: string }) => ({
            role: h.role === "user" ? "user" : "model",
            parts: [{ text: h.text }],
          })),
          {
            role: "user",
            parts: [{ text: message }],
          },
        ],
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text || "May your spiritual journey be blessed with peace and divine light." });
    } catch (err: any) {
      console.error("Gemini Chat Error:", err);
      res.status(500).json({
        error: "Failed to communicate with spiritual assistant",
        fallback: "Hari Om. May Lord Shiva and the divine deities grant you peace on your sacred yatra.",
      });
    }
  });

  // AI Yatra Itinerary Generator
  app.post("/api/generate-itinerary", async (req, res) => {
    try {
      const { destination, days = 3, devoteeType, pace, preferences, travelDates } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          itinerary: {
            title: `${days}-Day Sacred Yatra to ${destination || "Varanasi"}`,
            summary: `A transformative pilgrimage crafted for ${devoteeType || "devotees"} focusing on divine darshans, sacred river rituals, and peaceful meditation.`,
            days: Array.from({ length: Number(days) || 3 }).map((_, i) => ({
              day: i + 1,
              title: i === 0 ? "Purification & Sacred Ghats" : i === 1 ? "Principal Darshan & Ancient Temples" : "Ashram & Departure",
              activities: [
                {
                  time: "05:30 AM",
                  title: "Subah-e-Banaras / Morning River Aarti",
                  description: "Morning Vedic chants, snana ritual, and meditation along the sacred waters as the sun ascends.",
                  duration: "2 hours",
                  tips: "Wear modest cotton attire; hire an authorized wooden boat.",
                },
                {
                  time: "08:30 AM",
                  title: "Mahasthan Darshan & Abhishek",
                  description: "Special darshan in the Sanctum Sanctorum, offering bilva leaves and sacred Gangajal.",
                  duration: "2.5 hours",
                  tips: "Pre-book online corridor pass to avoid long queues.",
                },
                {
                  time: "06:00 PM",
                  title: "Maha Aarti Experience",
                  description: "Mesmerizing multi-tiered brass lamp worship with rhythmic conch blowing and devotional hymns.",
                  duration: "1.5 hours",
                  tips: "Arrive 45 minutes early for prime front seating.",
                },
              ],
            })),
          },
        });
      }

      const prompt = `Generate a detailed, authentic ${days}-day spiritual pilgrimage itinerary for ${destination || "Varanasi"}.
Devotee profile: ${devoteeType || "General Devotees"}
Pace: ${pace || "Balanced"}
Special preferences: ${preferences ? preferences.join(", ") : "Main temples, morning/evening aarti, authentic prasad, peaceful ghats"}
Dates: ${travelDates || "Upcoming season"}

Respond in valid JSON format matching this schema:
{
  "title": "String - e.g. 3-Day Sacred Kashi Moksha Yatra",
  "summary": "String - 2 sentences explaining the spiritual rhythm of this yatra",
  "days": [
    {
      "day": 1,
      "title": "String - theme of the day",
      "activities": [
        {
          "time": "String - e.g. 05:30 AM",
          "title": "String - activity name",
          "description": "String - practical & spiritual guidance",
          "duration": "String - e.g. 1.5 hours",
          "tips": "String - attire, accessibility, prasad, or etiquette tip"
        }
      ]
    }
  ],
  "packingWisdom": ["String 1", "String 2", "String 3"],
  "essentialEtiquette": ["String 1", "String 2", "String 3"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      res.json({ itinerary: parsed });
    } catch (err: any) {
      console.error("Generate Itinerary Error:", err);
      res.status(500).json({ error: "Failed to generate itinerary with AI" });
    }
  });

  // AI Virtual Offering & Personalized Mantra Generator
  app.post("/api/virtual-offering", async (req, res) => {
    try {
      const { templeName, deity, devoteeName, sankalpa, offeringType } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          success: true,
          blessing: {
            devotee: devoteeName || "Devotee",
            temple: templeName || "Kashi Vishwanath",
            deity: deity || "Lord Shiva",
            sanskritMantra: "ॐ नमः शिवाय",
            transliteration: "Om Namah Shivaya",
            meaning: "I bow to the Supreme Auspicious Divinity who brings peace, dissolves sorrow, and illuminates true consciousness.",
            personalizedMessage: `May your offering of ${offeringType || "Deepam (Sacred Light)"} at ${templeName || "the sacred sanctum"} bring spiritual illumination, fulfill your pure sankalpa for ${sankalpa || "peace and well-being"}, and bestow divine grace upon you and your family.`,
            recommendedChantCount: 108,
            auspiciousTime: "Brahma Muhurta (04:30 AM - 06:00 AM) or Sandhya (Sunset)",
          },
        });
      }

      const prompt = `You are a reverent Vedic Purohit and spiritual guide. A devotee named "${devoteeName || "Devotee"}" has performed a virtual offering of "${offeringType || "Sacred Diya / Deepam & Pushpanjali"}" for the temple "${templeName || "Kashi Vishwanath"}" dedicated to deity "${deity || "Lord Shiva"}" with the sacred intention/sankalpa: "${sankalpa || "Peace, Health and Spiritual Well-being"}".

Generate an authentic, personalized Vedic blessing and mantra for them.
Respond strictly in JSON format matching this schema:
{
  "devotee": "${devoteeName || "Devotee"}",
  "temple": "${templeName || "Sacred Shrine"}",
  "deity": "${deity || "Supreme Deity"}",
  "sanskritMantra": "String - authentic Devanagari Sanskrit mantra (e.g. ॐ नमः शिवाय or Mahamrityunjaya or Gayatri)",
  "transliteration": "String - clean English Roman transliteration with syllables",
  "meaning": "String - rich English translation and inner spiritual meaning",
  "personalizedMessage": "String - 2 to 3 sentences of heartful, serene, personalized spiritual blessing addressing their specific sankalpa and offering",
  "recommendedChantCount": 108,
  "auspiciousTime": "String - e.g. Brahma Muhurta / Pradosham / Evening Sandhya",
  "sadhanaTip": "String - practical advice on breathing or mindful chanting"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.6,
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      res.json({ success: true, blessing: parsed });
    } catch (err: any) {
      console.error("Virtual Offering Error:", err);
      res.status(500).json({ error: "Failed to generate personalized blessing" });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Divya Yatra server running on http://localhost:${PORT}`);
  });
}

startServer();
