import { GoogleGenAI, Modality, Type } from "@google/genai";
import { LearningStyle, GeneratedContent, QuizQuestion } from "../types";

const apiKey = process.env.GEMINI_API_KEY as string;
const ai = new GoogleGenAI({ apiKey });

export async function generateMLContent(
  topic: string,
  style: LearningStyle
): Promise<GeneratedContent> {
  const stylePrompts: Record<LearningStyle, string> = {
    visual: "Focus on describing visual analogies, diagrams, and mental models. Use bullet points and clear structure.",
    auditory: "Write in a conversational, narrative tone as if explaining to a listener. Use analogies that relate to sounds or rhythms.",
    reading: "Provide a detailed, technical, and structured written explanation with deep theoretical insights.",
    kinesthetic: "Focus on the 'how-to', implementation steps, and practical experiments. Use a hands-on approach.",
  };

  const prompt = `
    Explain the Machine Learning topic: "${topic}" for a student with a "${style}" learning style.
    ${stylePrompts[style]}
    
    Include:
    1. A clear explanation (text).
    2. A practical Python code snippet using popular libraries like scikit-learn, numpy, or pytorch (code).
    3. A 3-question quiz to test understanding (quiz).
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING },
          code: { type: Type.STRING },
          quiz: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctAnswer: { type: Type.INTEGER, description: "Index of the correct option (0-3)" },
                explanation: { type: Type.STRING },
              },
              required: ["question", "options", "correctAnswer", "explanation"],
            },
          },
        },
        required: ["text", "code", "quiz"],
      },
    },
  });

  return JSON.parse(response.text);
}

export async function generateMLImage(topic: string): Promise<string | undefined> {
  const prompt = `A clear, educational diagram or conceptual illustration of ${topic} in Machine Learning. Minimalist, professional, clean style.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return undefined;
}

export async function generateMLAudio(text: string): Promise<string | undefined> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: `Explain this clearly: ${text.substring(0, 500)}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (base64Audio) {
    return `data:audio/wav;base64,${base64Audio}`;
  }
  return undefined;
}
