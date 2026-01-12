
import { GoogleGenAI, Type } from "@google/genai";
import { AIInsight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function analyzeJobApplication(jobDescription: string, resumeText: string): Promise<AIInsight> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following job description and resume for a fit.
      
      Job Description: ${jobDescription}
      Resume: ${resumeText}
      
      Provide a fit score (0-100), key strengths, areas for improvement, and 3 specific interview questions they might ask based on this gap analysis.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestedQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["score", "strengths", "improvements", "suggestedQuestions"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Analysis Error:", error);
    // Return fallback data
    return {
      score: 0,
      strengths: ["Error analyzing application"],
      improvements: ["Check your API key or connection"],
      suggestedQuestions: ["Why do you want to work here?"]
    };
  }
}
