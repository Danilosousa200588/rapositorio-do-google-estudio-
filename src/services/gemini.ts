import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
});

export const getGeminiResponse = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: prompt,
    });
    return response.text || "Desculpe, não consegui gerar uma resposta.";
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Desculpe, tive um problema ao processar sua mensagem. Tente novamente mais tarde.";
  }
};

export const analyzeImage = async (prompt: string, base64Image: string, mimeType: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
        ],
      },
    });
    return response.text || "Não consegui analisar essa imagem no momento.";
  } catch (error) {
    console.error("Error analyzing image:", error);
    return "Não consegui analisar essa imagem no momento.";
  }
};
