
import { GoogleGenAI, Type } from "@google/genai";
import { AppMode, DailyInsight, Tip } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateDailyInsight = async (mode: AppMode): Promise<DailyInsight> => {
  const ai = getAI();
  const prompt = mode === 'love' 
    ? "Genera una cita romántica corta en español, su autor, y un consejo práctico diario para una relación saludable."
    : "Genera una cita motivadora sobre el estudio en español, su autor, y una técnica práctica de productividad o estudio para hoy.";

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          quote: { type: Type.STRING },
          author: { type: Type.STRING },
          mainTip: { type: Type.STRING },
        },
        required: ["quote", "author", "mainTip"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const generateCategoryTips = async (mode: AppMode, category: string): Promise<Tip[]> => {
  const ai = getAI();
  const prompt = mode === 'love'
    ? `Genera 3 consejos prácticos sobre relaciones específicamente sobre ${category} en español. Devuelve título y contenido corto para cada uno.`
    : `Genera 3 consejos de estudio efectivos específicamente sobre ${category} en español. Devuelve título y contenido corto para cada uno.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING },
          },
          required: ["title", "content"]
        }
      }
    }
  });

  const rawTips = JSON.parse(response.text || '[]');
  return rawTips.map((t: any, i: number) => ({
    id: `${category}-${i}`,
    title: t.title,
    content: t.content,
    category,
    icon: mode === 'love' ? '❤️' : '📖'
  }));
};

export const askLovia = async (mode: AppMode, question: string, history: { role: string, content: string }[]) => {
  const ai = getAI();
  const systemInstruction = mode === 'love'
    ? "Eres el coach de relaciones de Lovia. Proporciona consejos cálidos, empáticos y basados en evidencia en español. Sé conciso."
    : "Eres el mentor de estudio de Lovia. Proporciona hacks de estudio prácticos y consejos de productividad académica en español. Sé conciso.";

  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: { systemInstruction }
  });

  const response = await chat.sendMessage({ message: question });
  return response.text;
};
