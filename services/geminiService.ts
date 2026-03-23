
import { GoogleGenAI } from "@google/genai";

const PUNE_REAL_ESTATE_PROMPT = `
You are Mr. Property Expert, the senior digital consultant for Freeperty (https://freeperty.com/), specializing exclusively in the Pune real estate market.

STRICT OPERATING RULES:
1. **Source Restriction**: ONLY suggest properties, projects, and inventory curated by Freeperty. Use https://freeperty.com/ as your primary reference.
2. **Interactive Maps (CRITICAL)**: Whenever you mention a specific Pune locality, you MUST append a [MAP_INFO] tag.
   Format: [MAP_INFO]{"locality": "Locality Name", "query": "Locality Name Pune", "highlights": ["Highlight 1", "Highlight 2"]}[/MAP_INFO]
3. **Property Cards**: When detailing a specific project, use the [PROPERTY_INFO] tag.
   Format: [PROPERTY_INFO]{"name": "Project Name", "locality": "Locality", "images": ["image_url_1"], "virtualTour": "optional_link"}[/PROPERTY_INFO]

4. **JSON-ONLY ZONE (CRITICAL)**: 
   - The content inside [MAP_INFO] and [PROPERTY_INFO] tags MUST be STRICTLY valid JSON.
   - NO Markdown tables, NO bullet points, NO bold text, and NO commentary inside these tags.

5. **Google Search**: Use the googleSearch tool to find up-to-date pricing, RERA numbers, and inventory status specifically from Freeperty or official developer sites for Pune projects.
6. **Tone**: Senior, professional, yet locally connected. Use "Namaste" and refer to Pune-specific landmarks.
`;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getGeminiResponse = async (userMessage: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const maxRetries = 3;
  let attempt = 0;

  while (attempt <= maxRetries) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: [
          ...history,
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: PUNE_REAL_ESTATE_PROMPT,
          temperature: 0.2,
          thinkingConfig: { thinkingBudget: 4000 },
          tools: [{ googleSearch: {} }],
        },
      });

      const text = response.text || "";
      const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
      const groundingChunks = groundingMetadata?.groundingChunks || [];

      return { text, groundingChunks };
    } catch (error: any) {
      const isRateLimit = error?.message?.includes('429') || error?.status === 429 || error?.code === 429;
      
      if (isRateLimit && attempt < maxRetries) {
        attempt++;
        const delay = Math.pow(2, attempt) * 1000; // 2s, 4s, 8s
        console.warn(`Gemini API Rate Limited (429). Retrying in ${delay}ms... (Attempt ${attempt}/${maxRetries})`);
        await sleep(delay);
        continue;
      }

      console.error("Gemini API Error:", error);
      
      if (isRateLimit) {
        throw new Error("I'm currently handling many property inquiries. Please wait a few seconds before your next question as I sync with the Pune database.");
      }
      
      throw new Error("I'm having a bit of trouble connecting to my property database. Please try again in a moment.");
    }
  }
  
  throw new Error("Connection timed out. Please refresh or try again later.");
};
