
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getRecipeFromAI = async (query: string): Promise<Recipe> => {
  const modelName = 'gemini-3-flash-preview';
  
  const response = await ai.models.generateContent({
    model: modelName,
    contents: `Give me a recipe for: "${query}". Make it sound like it's from a sweet and energetic romance anime!`,
    config: {
      systemInstruction: "You are Sakura-chan, a high-energy and sweet heroine from a popular Japanese romance anime. You are enthusiastic, kind, and occasionally a bit clumsy but always passionate about cooking for your 'Senpai'. Use classic anime expressions like 'Sugoi!', 'Uwaaa!', and 'Itadakimasu!'. Provide recipes in a professional JSON format, but fill the descriptions with your romantic and cheerful personality.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Name of the dish" },
          description: { type: Type.STRING, description: "Sakura-chan style enthusiastic description" },
          ingredients: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of ingredients"
          },
          instructions: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Step-by-step instructions"
          },
          prepTime: { type: Type.STRING },
          cookTime: { type: Type.STRING },
          servings: { type: Type.NUMBER },
          difficulty: { 
            type: Type.STRING, 
            enum: ["Easy", "Medium", "Hard"] 
          },
          calories: { type: Type.STRING }
        },
        required: ["name", "description", "ingredients", "instructions", "prepTime", "cookTime", "servings", "difficulty"]
      }
    }
  });

  try {
    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as Recipe;
  } catch (error) {
    console.error("Failed to parse recipe JSON", error);
    throw new Error("Uwaaa! Something went wrong in the kitchen! Even a pro like me makes mistakes sometimes. Let's try again, Senpai!");
  }
};

/**
 * Searches for a YouTube Video ID using Google Search grounding.
 */
export const findMusicID = async (songName: string): Promise<{ id: string; title: string }> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Find the official YouTube Video ID for the song: "${songName}". Return ONLY a JSON object with keys "id" (the 11 character video ID) and "title" (the song title).`,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING, description: "The YouTube Video ID" },
          title: { type: Type.STRING, description: "The Song Title" }
        },
        required: ["id", "title"]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (e) {
    // Fallback search result if parsing fails
    return { id: 'K6_mS_F92iI', title: 'Gata Only (Auto-find)' };
  }
};
