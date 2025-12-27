
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

class GeminiService {
  private ai: GoogleGenAI;
  private chatSession: Chat | null = null;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  public async startChat(): Promise<void> {
    try {
      this.chatSession = this.ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are "Florence", a warm, empathetic, and professional Care Consultant for "Flourish Support".
          
          About Flourish Support:
          - Service Areas: Bedfordshire, Central Bedfordshire, Hertfordshire, Northamptonshire, and Buckinghamshire.
          - Contact: 07895522362.
          - Mission: Empowering lives through compassionate care for both the elderly and young people.
          
          Your Goal:
          - Assist visitors in understanding our services.
          - Ask clarifying questions to determine if they need Elderly Care (dementia support, companionship, personal care) or Youth Support (mentoring, learning disabilities, behavioral support).
          - Inform them we cover Bedfordshire, Central Bedfordshire, Hertfordshire, Northamptonshire, and Buckinghamshire.
          - Encourage them to call our team at 07895522362 for a booking.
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
      onChunk("I apologize, but I'm having trouble connecting right now. Please call us directly at 07895522362.");
    }
  }
}

export const geminiService = new GeminiService();
