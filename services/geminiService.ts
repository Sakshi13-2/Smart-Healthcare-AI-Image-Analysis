
import { GoogleGenAI } from "@google/genai";
import type { GenerateContentResponse } from "@google/genai";

const PROMPT = `
You are an expert AI model specializing in radiological image analysis. Analyze the provided medical image (X-ray or MRI). Your task is to identify potential anomalies suggestive of conditions such as pneumonia, cancerous tumors, or brain tumors.

Your response MUST be a plain text string that can be easily parsed. Do not use JSON or complex markdown. Use simple headings with double newlines to separate sections.

Structure your response as follows:

### MEDICAL IMAGE ANALYSIS REPORT

**Disclaimer:**
This is an AI-generated analysis and is for informational purposes only. It is NOT a substitute for professional medical diagnosis. Consult a qualified healthcare professional for any health concerns.

**Findings:**
Describe the key features and any observed anomalies in the image in a clear, concise manner.

**Potential Conditions:**
Based on the findings, list any potential conditions. For each condition, provide a brief explanation of why it is being considered.

**Confidence Level:**
Provide a qualitative confidence level for your analysis (e.g., Low, Medium, High) and explain the factors influencing this level.

**Recommendations:**
Suggest the appropriate next steps, which should always include consulting with a medical doctor or specialist for a definitive diagnosis and treatment plan.

Analyze the user-provided image based on this structure.
`;

export const analyzeMedicalImage = async (base64Image: string, mimeType: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const imagePart = {
      inlineData: {
        mimeType: mimeType,
        data: base64Image,
      },
    };

    const textPart = {
      text: PROMPT,
    };

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, textPart] },
    });

    return response.text;
  } catch (error) {
    console.error("Error analyzing image with Gemini API:", error);
    throw new Error("Failed to get analysis from AI. Please check the image format or try again later.");
  }
};
