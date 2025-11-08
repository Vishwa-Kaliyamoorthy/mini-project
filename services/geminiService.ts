
import { GoogleGenAI, Type } from "@google/genai";
import { ProblemStatement } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function generateProblemStatement(
  domain: string,
  technology: string,
  keyword: string
): Promise<ProblemStatement> {
  const prompt = `
    You are an expert hackathon organizer and creative problem-setter. 
    Your task is to generate a compelling and well-defined problem statement for a hackathon.

    The problem statement should be based on the following criteria:
    - Domain: ${domain}
    - Technology: ${technology}
    - Specific Theme/Keyword: ${keyword || "General"}

    Please generate a response in JSON format. The JSON object should have the following structure:
    {
      "title": "A catchy and descriptive title for the problem statement.",
      "description": "A detailed paragraph (3-5 sentences) explaining the problem, its context, and why it's important to solve. It should be challenging but achievable within a hackathon timeframe.",
      "challenges": [
        "A bullet point for a specific technical or creative challenge to consider.",
        "Another bullet point for a potential feature or goal.",
        "A third bullet point suggesting a target audience or success metric."
      ]
    }

    Make the problem statement inspiring and open-ended enough to allow for creative solutions.
  `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      description: { type: Type.STRING },
      challenges: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
    },
    required: ["title", "description", "challenges"],
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);
    
    // Basic validation
    if (parsedJson.title && parsedJson.description && Array.isArray(parsedJson.challenges)) {
        return parsedJson as ProblemStatement;
    } else {
        throw new Error("Invalid JSON structure received from API.");
    }

  } catch (error) {
    console.error("Error generating problem statement:", error);
    throw new Error("Failed to generate a problem statement. The model may be unavailable or the request was invalid.");
  }
}
