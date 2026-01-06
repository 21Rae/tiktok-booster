
import { GoogleGenAI, Type } from "@google/genai";
import { HookResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateTikTokHooks = async (productDescription: string): Promise<HookResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are an expert TikTok Affiliate Marketing Strategist. 
    Generate 3 high-converting viral hook formulas and 1 content idea for the following product: "${productDescription}".
    The hooks should use proven psychology: curiosity, controversy, or transformation.
    The content idea should be UGC style for beauty/lifestyle niches.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          hooks: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3 viral hook formulas"
          },
          contentIdea: {
            type: Type.STRING,
            description: "1 specific content strategy/idea"
          }
        },
        required: ["hooks", "contentIdea"]
      }
    }
  });

  return JSON.parse(response.text);
};
