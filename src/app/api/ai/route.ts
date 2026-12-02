import { NextResponse } from "next/server";

const MODELS = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];

const PROMPTS: Record<string, string> = {
  report: "You are BuildSync AI, a construction project analyst. Write a professional project progress report based on this data. Keep it structured with headings: Summary, Budget, Progress, Risks, Recommendations.",
  expenses: "You are BuildSync AI. Analyze these construction expenses: totals, biggest cost heads, anomalies, and 3 practical cost-saving suggestions.",
  budget: "You are BuildSync AI. Give budget insights and risk warnings for these construction projects in clear, prioritized points.",
  summarize: "Summarize this construction document into key points: amounts, dates, obligations, risks and next actions.",
  risks: "You are BuildSync AI. List construction project risks from this data, prioritized High/Medium/Low with a short action for each.",
};

export async function POST(req: Request) {
  try {
    const { tool, input } = await req.json();
    const key = process.env.GEMINI_API_KEY;
    if (!key) return NextResponse.json({ live: false, reason: "no_key" });
    const prompt = `${PROMPTS[tool] || PROMPTS.budget}\n\n${String(input || "").slice(0, 8000)}`;
    for (const model of MODELS) {
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        });
        if (!r.ok) continue;
        const j = await r.json();
        const text = j?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return NextResponse.json({ live: true, text });
      } catch {}
    }
    return NextResponse.json({ live: false, reason: "api_error" });
  } catch {
    return NextResponse.json({ live: false, reason: "bad_request" });
  }
}
