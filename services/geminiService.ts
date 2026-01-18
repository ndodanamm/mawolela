
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Use process.env.API_KEY directly as required by the Gemini SDK guidelines
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSecurityAdvice = async (userConcern: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: userConcern,
    config: {
      systemInstruction: `You are the Lead Security Consultant at Mawolela Security Services. 
      Your tone is professional, authoritative, yet reassuring. 
      Provide concise, actionable security advice based on the user's input.
      Mention specific services like Armed Response, K9 Units, CCTV, or Perimeter Fencing where appropriate.`,
    },
  });
  return response.text;
};

export const getSmartRiskAssessment = async (description: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following scenario and provide a risk assessment: ${description}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          level: {
            type: Type.STRING,
            description: "Risk level: Low, Medium, or High",
          },
          summary: {
            type: Type.STRING,
            description: "Short summary of the security vulnerability.",
          },
          recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of actionable security improvements.",
          },
        },
        required: ["level", "summary", "recommendations"],
      },
    },
  });
  
  try {
    // Extract text directly from response property as per SDK guidelines
    return JSON.parse(response.text || '{}');
  } catch (e) {
    console.error("Failed to parse AI response as JSON", e);
    return null;
  }
};
