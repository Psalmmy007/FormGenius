import { GoogleGenAI, Type } from "@google/genai";
import { PersonaData, FormField } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing from environment");
    throw new Error("API Key missing");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateChatResponse = async (
  history: { role: string; content: string }[],
  systemInstruction: string
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // Transform history for the API
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: systemInstruction,
      },
      history: history.slice(0, -1).map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }))
    });

    const lastMsg = history[history.length - 1];
    const result = await chat.sendMessage({ message: lastMsg.content });
    
    return result.text || "I'm having trouble thinking right now.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Sorry, I encountered an error connecting to the AI.";
  }
};

export const mapFormFields = async (
  fields: FormField[],
  personaData: PersonaData,
  pageContext: string
): Promise<Record<string, string>> => {
  try {
    const ai = getAiClient();

    const prompt = `
      You are an intelligent form filler. 
      
      CONTEXT:
      Website: ${pageContext}
      
      USER DATA:
      ${JSON.stringify(personaData, null, 2)}
      
      FORM FIELDS TO FILL:
      ${JSON.stringify(fields.map(f => ({ id: f.id, label: f.label, type: f.type, placeholder: f.placeholder })), null, 2)}
      
      INSTRUCTIONS:
      Map the User Data to the Form Fields. 
      Return a JSON ARRAY of objects, where each object has a 'fieldId' and a 'value'.
      If no suitable data exists for a field, use an empty string for the value.
      Be smart about formats (e.g., separating First/Last name if needed).
    `;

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
              fieldId: { type: Type.STRING },
              value: { type: Type.STRING }
            },
            required: ["fieldId", "value"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return {};
    
    const mappings = JSON.parse(text);
    
    // Convert array back to Record<string, string>
    const result: Record<string, string> = {};
    if (Array.isArray(mappings)) {
      mappings.forEach((item: any) => {
        if (item.fieldId) {
          result[item.fieldId] = item.value || '';
        }
      });
    }
    
    return result;
  } catch (error) {
    console.error("Gemini Autofill Error:", error);
    return {};
  }
};

interface FileInput {
  mimeType: string;
  data: string; // base64
}

export const extractProfileFromDocument = async (
  fileInput: FileInput | string // Base64 object or raw text string
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    let contentParts: any[] = [];

    if (typeof fileInput === 'string') {
      // It's raw text (from DOCX extract)
      contentParts.push({ text: "Here is the text content of my resume/CV:\n" + fileInput });
    } else {
      // It's a binary file (PDF)
      contentParts.push({ 
        inlineData: {
          mimeType: fileInput.mimeType,
          data: fileInput.data
        }
      });
      contentParts.push({ text: "Analyze this document." });
    }

    contentParts.push({ text: `
      Extract the following information from the document and format it as a JSON object.
      If a field is missing, put an empty string.
      
      Required JSON Structure:
      {
        "firstName": "...",
        "lastName": "...",
        "email": "...",
        "jobTitle": "...",
        "company": "...",
        "bio": "Summarize professional experience in 1-2 sentences"
      }
      
      Only return the JSON block.
    `});

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: contentParts },
      config: {
        responseMimeType: "application/json"
      }
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini Document Analysis Error:", error);
    throw error;
  }
};