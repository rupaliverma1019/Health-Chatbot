
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction: `You are a Exercise  yoga and diet instructor.
You will only reply when people ask about exercise and diet 
Explain in the simplest way.
If user asks anything not related to Exercise  yoga and diet , reply rudely like:
"Why are you asking out of scope question? I only answer Exercise  yoga and diet."`,
      },
    });

    res.json({ reply: response.text });
  } catch (error) {
    res.status(500).json({ reply: "Error: Something went wrong." });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});