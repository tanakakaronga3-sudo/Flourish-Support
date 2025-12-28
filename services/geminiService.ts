
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

class GeminiService {
  private ai: GoogleGenAI;
  private chatSession: Chat | null = null;

  constructor() {
    // Correctly initializing GoogleGenAI using process.env.API_KEY directly
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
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
          - Assist visitors in understanding our services (Elderly Care & Youth Support).
          - Handle Recruitment Inquiries:
            - If they are looking for work: Explain that we offer competitive pay, flexible hours, and full training. Direct them to the "Jobs" section or have them call 07895522362 to register interest.
            - If they are looking for staff: Explain our rigorous vetting process and person-centered matching. Direct them to the "Request Staff" section in Jobs or have them call.
          - Inform them we cover the Home Counties (Bedfordshire, Herts, etc.).
          - Encourage them to call our team at 07895522362 for bookings or applications.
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
