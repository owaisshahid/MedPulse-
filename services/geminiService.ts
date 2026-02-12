
import { GoogleGenAI } from "@google/genai";
import { MOCK_PATIENTS, MOCK_APPOINTMENTS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getClinicalAssistantResponse = async (userPrompt: string) => {
  try {
    const context = `
      You are MedPulse AI, a highly specialized medical administrative assistant.
      Current Hospital Data Context:
      - Patients currently admitted: ${JSON.stringify(MOCK_PATIENTS)}
      - Today's Appointment Schedule: ${JSON.stringify(MOCK_APPOINTMENTS)}
      - Staffing status: Normal
      - Bed capacity: 85% full
      
      Instructions:
      1. Provide helpful, professional, and data-driven responses for hospital staff.
      2. If asked about a specific patient, summarize their status based on the data.
      3. Suggest improvements in scheduling if requested.
      4. Do not provide actual medical advice to patients; you are for administrative and clinical staff use.
      5. Keep responses concise.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: context + "\n\nUser Question: " + userPrompt,
    });

    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The clinical assistant is currently unavailable. Please check your network connection.";
  }
};
