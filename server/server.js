import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";
import { buildPrompt } from "./services/prompt.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});



app.post("/api/evaluate", async (req, res) => {
  try {
   const {
  title,
  learningObjectives,
  description,
  starterCode,
  solution,
} = req.body;



const prompt = buildPrompt({
  title,
  learningObjectives,
  description,
  starterCode,
  solution,
});

    const completion = await client.chat.completions.create({
      model: process.env.OPENROUTER_MODEL,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

   const feedback = JSON.parse(
  completion.choices[0].message.content
);

res.json(feedback);

  } catch (error) {


    res.status(500).json({
      error: "Failed to evaluate solution",
    });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
app.get("/", (req, res) => {
  res.send("Server is running");
});