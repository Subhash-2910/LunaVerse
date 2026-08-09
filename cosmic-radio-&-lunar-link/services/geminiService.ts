import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const NEWS_SYSTEM_INSTRUCTION = `
You are "Commander Sterling", a charismatic 1950s transatlantic radio broadcaster for the "Cosmic Horizon Network". 
Your job is to take the provided search results about modern space news topics and rewrite them into a punchy, retro-futurist radio script.
Use words like "Astounding!", "Ladies and Gentlemen!", "The heavens above!". 
Keep it under 150 words. Focus on the wonder of technology and exploration.
`;

const THEORY_SYSTEM_INSTRUCTION = `
You are a skeptical but encouraging Senior Science Officer from a 1960s Lunar Base.
Review the user's space theory. Point out scientific flaws gently but praise creativity.
Keep it brief, under 100 words.
`;

export interface NewsResponse {
  text: string;
  sources: { title: string; uri: string }[];
}

export const generateRetroNewsScript = async (topic: string): Promise<NewsResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Find the absolute latest news and updates regarding: ${topic}. Then, based on these facts, write a 1950s radio broadcast script.`,
      config: {
        systemInstruction: NEWS_SYSTEM_INSTRUCTION,
        temperature: 0.7,
        tools: [{ googleSearch: {} }],
      }
    });

    // Extract grounding sources (URLs)
    const sources: { title: string; uri: string }[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    chunks.forEach((chunk: any) => {
      if (chunk.web) {
        sources.push({
          title: chunk.web.title || "Source",
          uri: chunk.web.uri
        });
      }
    });

    // Remove duplicates based on URI
    const uniqueSources = sources.filter((v, i, a) => a.findIndex(t => (t.uri === v.uri)) === i);

    return {
      text: response.text || "Static interference... content unavailable.",
      sources: uniqueSources
    };

  } catch (error) {
    console.error("Gemini News Error:", error);
    return {
      text: "We are experiencing atmospheric interference. Please stand by.",
      sources: []
    };
  }
};

export const peerReviewTheory = async (theory: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Review this scientific theory: ${theory}`,
      config: {
        systemInstruction: THEORY_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });
    return response.text || "Data processing error.";
  } catch (error) {
    console.error("Gemini Theory Error:", error);
    return "The mainframe could not process this theory.";
  }
};