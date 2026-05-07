import { buildFallbackAiInsights } from "../utils/analysisHelpers.js";

const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models";
const DEFAULT_MODEL = process.env.GEMINI_MODEL || "gemini-1.5-flash";

const extractJsonBlock = (text) => {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Gemini response did not contain valid JSON.");
  }

  return JSON.parse(text.slice(start, end + 1));
};

const buildPrompt = ({ metrics, patterns, recentLogs }) => {
  const payload = {
    metrics,
    patterns,
    recentLogs: recentLogs.map((log) => ({
      action: log.action,
      status: log.status,
      plannedTime: log.plannedTime,
      actualTime: log.actualTime,
      reason: log.reason,
      createdAt: log.createdAt,
    })),
  };

  return `
You are a behavioral performance coach. Analyze the user's history and generate direct, useful guidance.

Rules:
- Base every claim on the supplied behavior history only.
- Be honest, specific, and useful.
- Do not sound generic or motivational.
- Return strict JSON only with this shape:
{
  "summary": "2-4 sentence overview",
  "focusAreas": [
    { "title": "short title", "insight": "1-2 sentence insight" },
    { "title": "short title", "insight": "1-2 sentence insight" },
    { "title": "short title", "insight": "1-2 sentence insight" }
  ],
  "suggestions": [
    "specific action 1",
    "specific action 2",
    "specific action 3"
  ],
  "confidence": "Low|Medium|High"
}

Behavior data:
${JSON.stringify(payload, null, 2)}
  `.trim();
};

export const generateGeminiInsights = async (analysisInput) => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return buildFallbackAiInsights(analysisInput);
  }

  try {
    const response = await fetch(`${GEMINI_URL}/${DEFAULT_MODEL}:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: buildPrompt(analysisInput),
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.5,
          topP: 0.9,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini request failed with status ${response.status}.`);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("").trim();

    if (!text) {
      throw new Error("Gemini returned an empty response.");
    }

    const parsed = extractJsonBlock(text);

    return {
      summary: parsed.summary || buildFallbackAiInsights(analysisInput).summary,
      focusAreas: Array.isArray(parsed.focusAreas) ? parsed.focusAreas.slice(0, 3) : buildFallbackAiInsights(analysisInput).focusAreas,
      suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions.slice(0, 3) : buildFallbackAiInsights(analysisInput).suggestions,
      confidence: parsed.confidence || "Low",
      source: "gemini",
    };
  } catch {
    return buildFallbackAiInsights(analysisInput);
  }
};
