/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Router } from "express";
import type { Request, Response } from "express";
// FIXED: correct import name
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const router = Router();

// FIXED: correct constructor + correct argument (string, not object)
const apiKey = process.env.GEMINI_API_KEY as string;
const ai = new GoogleGenerativeAI(apiKey);

router.post("/chat", async (req: Request, res: Response): Promise<void> => {
  try {
    const { message, lessonTitle } = req.body;

    if (!message) {
      res.status(400).json({ message: "Message query is required." });
      return;
    }

    const systemInstruction = `
      You are ByteBot, an elite, highly encouraging, friendly, and witty AI programming tutor for the BytePath platform.
      The student is currently practicing the topic: "${lessonTitle || "Python Programming"}".
      Your job is to answer their query concisely, accurately, and step-by-step.
      Use clear markdown formatting and clean code blocks for Python snippets. Keep descriptions easy to understand for beginners.
    `;

    // Fetching the correct model via the initialized client instance
    const model = ai.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: systemInstruction
    });

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: message }] }]
    });

    const responseText = result.response.text();

    res.status(200).json({ reply: responseText });
  } catch (error) {
    console.error("Gemini AI Core Error:", error);
    res.status(500).json({ message: "ByteBot failed to compile an AI response." });
  }
});

export default router;