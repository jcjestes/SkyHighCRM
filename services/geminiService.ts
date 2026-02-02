
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTrainingRoadmap = async (studentGoals: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Create a brief recruitment strategy or flight training roadmap for a student/region with these goals: ${studentGoals}. Output only JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            roadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  phase: { type: Type.STRING },
                  hoursEstimate: { type: Type.NUMBER },
                  focus: { type: Type.STRING }
                }
              }
            },
            totalMonths: { type: Type.NUMBER }
          }
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Roadmap Error:", error);
    return null;
  }
};

export const generateMarketingCampaign = async (region: string, programType: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a high-end aviation marketing campaign for flight school recruitment in ${region} for a ${programType} program. Include a punchy headline, a lead magnet idea, and three social media post concepts. Output only JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            leadMagnet: { type: Type.STRING },
            campaignSteps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  content: { type: Type.STRING },
                  platform: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Marketing Error:", error);
    return null;
  }
};
