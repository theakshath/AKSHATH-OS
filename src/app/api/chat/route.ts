import { NextRequest, NextResponse } from "next/server";
import { queryKnowledgeBase, SYSTEM_PROMPT } from "@/lib/assistantKnowledge";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, history } = body as {
      message?: string;
      history?: ChatMessage[];
    };

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "A valid message string is required." },
        { status: 400 }
      );
    }

    const trimmedMessage = message.trim();

    // Check for optional configured external AI keys (Gemini / OpenAI)
    const geminiApiKey = process.env.GEMINI_API_KEY;
    const openaiApiKey = process.env.OPENAI_API_KEY;

    // 1. If Gemini API key is configured, query Gemini securely
    if (geminiApiKey) {
      try {
        const geminiEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`;

        // Build contents array with system instruction and history
        const contents = [];
        
        if (history && Array.isArray(history)) {
          for (const item of history.slice(-6)) {
            contents.push({
              role: item.role === "assistant" ? "model" : "user",
              parts: [{ text: item.content }],
            });
          }
        }

        contents.push({
          role: "user",
          parts: [{ text: trimmedMessage }],
        });

        const geminiResponse = await fetch(geminiEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: SYSTEM_PROMPT }],
            },
            contents,
            generationConfig: {
              temperature: 0.2,
              maxOutputTokens: 600,
            },
          }),
        });

        if (geminiResponse.ok) {
          const geminiData = await geminiResponse.json();
          const generatedText =
            geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;

          if (generatedText && typeof generatedText === "string") {
            return NextResponse.json({
              success: true,
              answer: generatedText.trim(),
              source: "ai",
              suggestedFollowUps: [
                "Tell me about SolarVerse.",
                "Explain Disruption Healer.",
                "What technologies does he use?",
                "How can I contact him?",
              ],
            });
          }
        }
      } catch (err) {
        // Fallback to internal grounded knowledge base on upstream failure
        console.warn("External Gemini API call failed, falling back to local knowledge core:", err);
      }
    }

    // 2. If OpenAI API key is configured
    if (openaiApiKey) {
      try {
        const openaiEndpoint = "https://api.openai.com/v1/chat/completions";
        const messages = [
          { role: "system", content: SYSTEM_PROMPT },
          ...(history && Array.isArray(history)
            ? history.slice(-6).map((h) => ({ role: h.role, content: h.content }))
            : []),
          { role: "user", content: trimmedMessage },
        ];

        const openAiRes = await fetch(openaiEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openaiApiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages,
            temperature: 0.2,
            max_tokens: 600,
          }),
        });

        if (openAiRes.ok) {
          const openAiData = await openAiRes.json();
          const generatedText = openAiData?.choices?.[0]?.message?.content;
          if (generatedText) {
            return NextResponse.json({
              success: true,
              answer: generatedText.trim(),
              source: "ai",
              suggestedFollowUps: [
                "Tell me about SolarVerse.",
                "Explain Disruption Healer.",
                "What technologies does he use?",
                "How can I contact him?",
              ],
            });
          }
        }
      } catch (err) {
        console.warn("External OpenAI API call failed, falling back to local knowledge core:", err);
      }
    }

    // 3. Fallback: Predefined grounded Knowledge Base
    const fallbackResponse = queryKnowledgeBase(trimmedMessage);
    return NextResponse.json({
      success: true,
      ...fallbackResponse,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        error: "Internal server error occurred while processing knowledge request.",
      },
      { status: 500 }
    );
  }
}

