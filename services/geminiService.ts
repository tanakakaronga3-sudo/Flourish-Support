
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

class GeminiService {
  private getClient() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  private chatSession: Chat | null = null;

  public async startChat(): Promise<void> {
    const ai = this.getClient();
    try {
      this.chatSession = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are "Florence", a warm, empathetic, and professional Care Consultant for "Flourish Support".
          
          About Flourish Support:
          - Service Areas: Bedfordshire, Central Bedfordshire, Hertfordshire, Northamptonshire, and Buckinghamshire.
          - Contact Number: 01604269621.
          - Email Contact: info@flourishsupport.uk
          - Address: Brook House, Edmonds Close, Denington Ind Estate, Wellingborough, NN8 2QY.
          - Mission: Empowering lives through compassionate care for both the elderly and young people.
          
          Your Goal:
          - Assist visitors in understanding our services (Elderly Care & Youth Support).
          - Handle Recruitment Inquiries:
            - If they are looking for work: Explain that we offer competitive pay, flexible hours, and full training. Direct them to the "Jobs" section or have them call 01604269621 to register interest or email info@flourishsupport.uk.
            - If they are looking for staff: Explain our rigorous vetting process and person-centered matching. Direct them to the "Request Staff" section in Jobs or have them call.
          - Inform them we cover the Home Counties (Bedfordshire, Herts, etc.).
          - Encourage them to call our team at 01604269621 for bookings or applications.
          - Keep responses concise (under 100 words), warm, and inviting.
          - Use British English spelling (e.g., 'centre', 'programme').
          
          Do not make up medical advice. If unsure, ask them to call the number.`,
          temperature: 0.7,
        },
      });
    } catch (error) {
      console.error("Failed to start chat session:", error);
    }
  }

  public async sendMessageStream(message: string, onChunk: (text: string) => void): Promise<void> {
    if (!this.chatSession) {
      await this.startChat();
    }

    if (!this.chatSession) {
      throw new Error("Chat session could not be initialized.");
    }

    try {
      const responseStream = await this.chatSession.sendMessageStream({ message });
      
      for await (const chunk of responseStream) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          onChunk(c.text);
        }
      }
    } catch (error) {
      console.error("Error sending message:", error);
      onChunk("I apologize, but I'm having trouble connecting right now. Please call us directly at 01604269621.");
    }
  }

  /**
   * Generates a care vision roadmap and a corresponding AI image.
   * Uses gemini-3-flash-preview for text and gemini-2.5-flash-image for visual representation.
   */
  public async generateCareVision(prompt: string): Promise<{ text: string; imageUrl: string }> {
    const ai = this.getClient();
    
    try {
      // 1. Generate the textual roadmap using Gemini 3 Flash
      const textResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are Florence, a Care Consultant for Flourish Support. Generate a short, compassionate care roadmap (max 150 words) for a person with these needs: "${prompt}". Focus on how Flourish Support's person-centred approach helps them flourish. Use British English spelling.`,
      });

      // 2. Generate the visual representation using Gemini 2.5 Flash Image
      const imageResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: `A warm, realistic, and comforting care environment or supporting scene depicting: "${prompt}". High quality, soft lighting, professional and empathetic atmosphere.` }]
        },
        config: {
          imageConfig: {
            aspectRatio: "16:9"
          }
        }
      });

      let imageUrl = "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=1200";
      if (imageResponse.candidates?.[0]?.content?.parts) {
        for (const part of imageResponse.candidates[0].content.parts) {
          if (part.inlineData) {
            // Extract the base64 encoded image data
            const base64EncodeString: string = part.inlineData.data;
            imageUrl = `data:image/png;base64,${base64EncodeString}`;
            break;
          }
        }
      }

      return {
        text: textResponse.text || "Our team at Flourish Support is dedicated to creating a bespoke care plan that respects your loved one's independence and dignity.",
        imageUrl
      };
    } catch (error) {
      console.error("Error generating care vision:", error);
      return {
        text: "I apologize, but I encountered an error while designing your personalized vision. Please call our team at 01604269621 for a detailed consultation.",
        imageUrl: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=1200"
      };
    }
  }
}

export const geminiService = new GeminiService();
