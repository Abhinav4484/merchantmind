import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { analyzeQuery } from "@/lib/recommendationEngine";
import type { Category } from "@/types";

const allowedCategories: Category[] = ["headphones", "smartphone", "laptop", "shoes"];

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const query = typeof body === "object" && body !== null && "query" in body && typeof body.query === "string" ? body.query.trim() : "";
  if (!query) return NextResponse.json({ success: false, error: "A buyer query is required." }, { status: 400 });
  const fallback = analyzeQuery(query);
  if (!process.env.GEMINI_API_KEY) return NextResponse.json({ success: true, mode: "local", intent: fallback });
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({ model: "gemini-2.5-flash", contents: query, config: { responseMimeType: "application/json", systemInstruction: "Extract buyer intent only. Never recommend products or invent products, prices, discounts, or features. Return JSON with category (headphones, smartphone, laptop, shoes, or null), purpose string, budget number or null, preferences string array, confidence 0-100." } });
    const parsed: unknown = JSON.parse(response.text ?? "{}");
    if (typeof parsed !== "object" || parsed === null) throw new Error("Invalid AI response");
    const value = parsed as { category?: unknown; purpose?: unknown; budget?: unknown; preferences?: unknown; confidence?: unknown };
    const category = typeof value.category === "string" && allowedCategories.includes(value.category as Category) ? value.category as Category : fallback.category;
    const budget = typeof value.budget === "number" && Number.isFinite(value.budget) && value.budget > 0 ? value.budget : fallback.budget;
    const preferences = Array.isArray(value.preferences) ? value.preferences.filter((item): item is string => typeof item === "string").slice(0, 6) : fallback.preferences;
    return NextResponse.json({ success: true, mode: "gemini", intent: { category, productLabel: category ? category[0].toUpperCase() + category.slice(1) : "Unknown", purpose: typeof value.purpose === "string" ? value.purpose.slice(0, 60) : fallback.purpose, budget, preferences, confidence: typeof value.confidence === "number" ? Math.max(0, Math.min(100, Math.round(value.confidence))) : fallback.confidence, rawQuery: query } });
  } catch { return NextResponse.json({ success: true, mode: "local", intent: fallback }); }
}
