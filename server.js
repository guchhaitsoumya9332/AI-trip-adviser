// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Initialize Gemini with your API key
const genAI = new GoogleGenerativeAI("AIzaSyB68oYRr1nz1b9oeQgarkvyM_pLu6om6cY");

// 🧠 AI Trip Recommendation Route
app.post("/api/trip", async (req, res) => {
  try {
    const { destination, budget, interests } = req.body;

    const prompt = `
      You are an AI Trip Advisor. Create a personalized trip plan for ${destination}.
      Budget: ${budget}.
      Interests: ${interests}.
      Include:
      - Best time to visit
      - Top attractions
      - Food recommendations
      - Hotels (with pricing range)
      - Local travel tips
      Format nicely with emojis and section titles.
    `;

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    res.json({ itinerary: text });
  } catch (error) {
    console.error("❌ Error fetching AI response:", error);
    res.status(500).json({ error: "Error generating trip plan" });
  }
});

// 🌍 Start server
app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
