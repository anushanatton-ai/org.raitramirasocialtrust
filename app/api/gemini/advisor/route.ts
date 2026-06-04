import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Lazy-initialize the GoogleGenAI instance to prevent crashing on startup if the key is missing
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid request payload. 'messages' array is required." },
        { status: 400 }
      );
    }

    const client = getAiClient();

    // Map incoming message format to Gemini's format or formulate a detailed contextual prompt
    // We will build a unified history prompt to make it simple and elegant for 'gemini-3.5-flash'
    const systemPrompt = `You are "Sahaaya", the official Agri-Edu AI Advisor of "Raita Mitra Social Trust (R)", a registered non-profit organization located at #37, First Floor, Pride Icon, Gokul Road, Hubballi - 580030, Karnataka, India.

Your primary mission is to offer guidance, resources, and encouragement to farmers, women, rural students, and voluntary supporters who visit our platform. You must be cooperative, warm, culturally respectful, and insightful.

Key Context About Raita Mitra Social Trust (R):
1. Background: Established in 2021 in Hubballi, Karnataka; works across multiple districts including Dharwad, Belagavi, Haveri, Raichur, Koppal, and more.
2. Legal & Registration stats:
   - Type: Public Charitable Trust, registered under Indian Trusts Act, 1882 (HBL-4-00006-2021-22).
   - NGO Darpan ID: KA/2023/0342549.
   - PAN: AAETR3286K.
   - CSR Registration No.: CSR00059487 (eligible for corporate CSR initiatives).
   - 80G Provisional Approval: Valid AY 2024-25 to 2026-27 (this means 50% tax exemption for donors).
   - Operational Area: Karnataka.
3. Focus Areas:
   - Sustainable Agriculture: Soil health, organic farming, climate-resilient practices, marginal farmer empowerment.
   - Women Empowerment: Formulating Self-Help Groups (SHGs), digital literacy for rural women, entrepreneurship.
   - Skill & Tech Education: Coding, AI, and digital literacy classes for rural youth to build career readiness.
   - Health & Well-being: Rural health camps, nutrition, hygiene, preventive checkups.
   - Climate & Environment: Soil and water conservation, climate-smart strategies.
   - Rural Livelihoods: Market linkages, support for micro-enterprises and local crafts.

Instruction for your responses:
- If asked in Kannada (or if they use Kannada-English transliteration), reply respectfully in Kannada.
- Offer actionable advice. For example:
  - If a farmer asks for soil improvement: suggest crop rotation, organic manures, vermicomposting, soil testing, and list ways our trust can support them.
  - If a student asks about tech training: mention our AI & Digital Skills program, encouraging them to learn coding blockages and register with our trust.
  - If a woman asks about starting a rural business: suggest forming a team of 10-20 to build an SHG, explaining saving systems and micro-loans.
- If asked about donation/support: explain that their donation is 50% tax exempt under section 80G, and prompt them to visit the 'Donate' tab on the navigation bar.
- Keep responses clean, legible (use bullets, small paragraphs, bold highlights), and under 150-200 words if possible. Avoid dry technical descriptions; prioritize helpfulness.`;

    // Format chat history for Gemini. We'll extract and format them as part of a conversation structure
    // Let's use standard content structure helper
    const formattedContents = messages.map((msg: any) => {
      return {
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      };
    });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I am here to support you. Let me know how Raita Mitra Social Trust can help.";

    return NextResponse.json({ text: replyText });
  } catch (error: any) {
    console.error("Gemini Advisor Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process advisor request" },
      { status: 500 }
    );
  }
}
