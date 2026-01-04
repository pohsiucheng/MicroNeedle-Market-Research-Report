
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getMarketInsights = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a medical aesthetics industry analyst. Provide a professional and concise 3-paragraph summary on the following topic related to the Electric Microneedle industry: ${topic}. Focus on trends, technological shifts, and competitive landscape.`,
      config: {
        temperature: 0.7,
        topP: 0.9
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching Gemini insights:", error);
    return "Market analysis currently unavailable. Please check your network connection or API key.";
  }
};
