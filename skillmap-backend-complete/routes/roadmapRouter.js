import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();

// Gemini Client तयार कर
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Test route
router.get("/", (req, res) => {
  res.send("Roadmap works!");
});

// Generate route
router.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(prompt);

    res.json({ text: result.response.text() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// इथे default export कर
export default router;
