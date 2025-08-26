import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(bodyParser.json());

// Gemini client तयार कर
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.get("/", (req, res) => {
  res.send("✅ Backend is running!");
});

// manual_input route
app.post("/manual_input", async (req, res) => {
  try {
    const { education, skills, career_interests } = req.body;

    const prompt = `
    User Education: ${education}
    Skills: ${skills.join(", ")}
    Career Interests: ${career_interests.join(", ")}

    Generate a detailed career roadmap with step-by-step guidance.
    `;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);

    res.json({
      roadmap: result.response.text()
    });
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error.message });
  }
});

// server listen
app.listen(5000, () => {
  console.log("✅ Server running at http://localhost:5000");
});
