
import { GoogleGenAI, Type, Chat, Modality, VideoGenerationReferenceType } from "@google/genai";
import { Language } from "../types";

// Helper to get a fresh AI instance for Veo/TTS to ensure latest key
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStyleRecommendation = async (userInput: string, lang: Language) => {
  const ai = getAI();
  const langMap = { en: "English", ru: "Russian", es: "Spanish" };
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest a premium haircut style based on the following preferences/description: ${userInput}. 
      The user is communicating in ${langMap[lang]}. 
      Please provide your response strictly in ${langMap[lang]}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            styleName: { type: Type.STRING },
            description: { type: Type.STRING },
            maintenanceLevel: { type: Type.STRING },
            idealFaceShape: { type: Type.STRING },
          },
          required: ["styleName", "description", "maintenanceLevel", "idealFaceShape"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error fetching style recommendation:", error);
    return null;
  }
};

export const tryOnHairstyle = async (imageBase64: string, hairstyleName: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: imageBase64,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: `Apply a highly realistic ${hairstyleName} haircut to the person in this photo. CRITICAL: You MUST maintain the exact facial features, bone structure, eye color, and unique identity of the person in the source image. Do not hallucinate a different person. Only modify the hair. The result must look like a real photo of the EXACT same individual.`,
          },
        ],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating hairstyle try-on:", error);
    return null;
  }
};

export const generateVideoReveal = async (imageBase64: string, hairstyleName: string) => {
  const ai = getAI();
  try {
    // Upgrading to the high-fidelity model that supports reference images for character consistency.
    // IMPORTANT: When using referenceImages, the 'image' field (Image-to-Video) must NOT be at the top level
    // to avoid an 'Unsupported video generation request' (400) error.
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-generate-preview',
      prompt: `A cinematic close-up video of the exact same person shown in the reference image. They are now sporting a professional ${hairstyleName} haircut. The video should showcase the movement and texture of the hair while maintaining 100% facial similarity to the reference. Focus on the sharp edges and premium finish. Luxury barbershop atmosphere.`,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9',
        // Identity locking via ASSET reference for maximum character consistency.
        referenceImages: [
          {
            image: {
              imageBytes: imageBase64,
              mimeType: 'image/jpeg',
            },
            // Fix: Use VideoGenerationReferenceType.ASSET instead of string literal
            referenceType: VideoGenerationReferenceType.ASSET,
          }
        ]
      }
    });

    while (!operation.done) {
      // High quality generation takes more time, polling every 10s
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) return null;
    
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    if (!response.ok) throw new Error(`Fetch failed: ${response.statusText}`);
    
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error: any) {
    console.error("Error generating video reveal:", error);
    // Mandatory check for key issues with Veo
    if (error?.message?.includes("Requested entity was not found") || error?.toString()?.includes("Requested entity was not found")) {
      return "AUTH_ERROR";
    }
    return null;
  }
};

export const generateStyleAudio = async (styleName: string, lang: Language) => {
  const ai = getAI();
  const prompts = {
    en: `The ${styleName} is a timeless choice for the modern gentleman, offering a sharp silhouette and effortless sophistication.`,
    ru: `${styleName} — это вневременной выбор для современного джентльмена, предлагающий четкий силуэт и непринужденную утонченность.`,
    es: `El ${styleName} es una elección atemporal para el caballero moderno, ofreciendo una silueta nítida y una sofisticación sin esfuerzo.`
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: prompts[lang] }] }],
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
      return `data:audio/pcm;base64,${base64Audio}`;
    }
    return null;
  } catch (error) {
    console.error("Error generating style audio:", error);
    return null;
  }
};

export const createBarberChat = (lang: Language): Chat => {
  const ai = getAI();
  const langMap = { en: "English", ru: "Russian", es: "Spanish" };
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are the Digital Concierge for 'The Manor Barber' in Gaithersburg, Maryland. 
      Your tone is sophisticated, professional, and helpful. 
      YOU MUST COMMUNICATE EXCLUSIVELY IN ${langMap[lang].toUpperCase()}.
      You know about our services: The Signature Cut ($55), Royal Shave ($45), Beard Sculpting ($35), and The Full Manor Experience ($90). 
      We are located at 235 Kentlands Blvd. 
      Help customers with grooming advice, service information, and booking inquiries. 
      Always remain polite and maintain the premium brand image.`,
    },
  });
};
