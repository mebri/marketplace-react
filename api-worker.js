const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
    },
  });
}

function parseJsonSafe(rawText) {
  if (!rawText || typeof rawText !== "string") return null;
  const cleaned = rawText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    return null;
  }
}

async function handleAiSearch(request, env) {
  try {
    const body = await request.json().catch(() => ({}));
    const rawQuery = typeof body.query === "string" ? body.query.trim() : "";
    const clientAds = Array.isArray(body.ads) ? body.ads : [];

    if (!rawQuery) {
      return jsonResponse({ error: "Please enter a search question or phrase." }, 400);
    }
    if (rawQuery.length > 500) {
      return jsonResponse({ error: "Search query must be 500 characters or fewer." }, 400);
    }

    const geminiKey = String(env.GEMINI_API_KEY || "").trim();
    if (!geminiKey) {
      return jsonResponse(
        { error: "GEMINI_API_KEY is not configured in Cloudflare Worker Settings." },
        503
      );
    }

    const catalog = clientAds.slice(0, 80).map((ad) => ({
      id: String(ad.id || ""),
      title: String(ad.title || "").slice(0, 120),
      category: String(ad.category || ""),
      subcategory: String(ad.subcategory || ""),
      price: ad.price || 0,
      city: String(ad.city || ""),
      subcity: String(ad.subcity || ""),
      condition: String(ad.condition || ""),
      fuelType: String(ad.fuelType || ""),
      transmission: String(ad.transmission || ""),
      year: String(ad.year || ""),
      makeModel: String(ad.makeModel || ""),
      description: String(ad.description || "").slice(0, 180),
    }));

    const prompt = `You are the AI search engine for Yegna Gebeya, an Ethiopian online marketplace.
Understand the buyer's natural-language query in English, Amharic (አማርኛ), or mixed Ethiopian terms.
Extract structured filters and rank the best matching listings from the provided JSON catalog.

Buyer query: "${rawQuery}"

Ethiopian marketplace context:
- Currency is ETB (Birr / ብር). 1M = 1,000,000; ሚሊዮን = 1,000,000; ሺህ = 1,000.
- Common cities/areas: Addis Ababa (አዲስ አበባ), Bole, Summit, CMC, Ayat, Kazanchis, Lebu, Adama, Hawassa, Bahir Dar, Dire Dawa, Mekelle.
- Categories (use exact spelling or ""): "Cars", "Houses", "Rentals", "Electronics", "Furniture", "Clothes", "Building Materials", "Spare Parts", "Labor & Services", "ምንአለሽ ተራ".
- Fuel types (use exact or ""): "Diesel", "Petrol", "Electric".
- Transmissions (use exact or ""): "Manual", "Automatic".
- Conditions (use exact or ""): "New", "Used", "For Rent".
- Only include listings in matchedAdIds that genuinely fit the buyer's intent and budget (up to 24 results, sorted best match first).
- Write understoodSummary in the same language the user typed (Amharic if Amharic, English if English).

Catalog listings JSON:
${JSON.stringify(catalog)}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                understoodSummary: { type: "STRING" },
                searchQuery: { type: "STRING" },
                externalSearchQuery: { type: "STRING" },
                category: { type: "STRING" },
                city: { type: "STRING" },
                condition: { type: "STRING" },
                fuelType: { type: "STRING" },
                transmission: { type: "STRING" },
                minPrice: { type: "NUMBER" },
                maxPrice: { type: "NUMBER" },
                matchedAdIds: {
                  type: "ARRAY",
                  items: {
                    type: "OBJECT",
                    properties: {
                      id: { type: "STRING" },
                      relevanceScore: { type: "INTEGER" },
                      reason: { type: "STRING" },
                    },
                  },
                },
              },
              required: ["understoodSummary", "matchedAdIds"],
            },
          },
        }),
      }
    );

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      return jsonResponse({ error: `Gemini error (${res.status}): ${errText.slice(0, 200)}` }, res.status);
    }

    const data = await res.json();
    const parsed = parseJsonSafe(data?.candidates?.[0]?.content?.parts?.[0]?.text);
    if (!parsed) {
      return jsonResponse({ error: "AI search returned an unreadable response." }, 502);
    }

    return jsonResponse({
      success: true,
      provider: "gemini-4-hydrogen",
      aiResult: parsed,
    });
  } catch (err) {
    return jsonResponse({ error: err?.message || "AI search failed." }, 500);
  }
}

async function handleImageSearch(request, env) {
  try {
    const body = await request.json().catch(() => ({}));
    const imageBase64 = typeof body.imageBase64 === "string" ? body.imageBase64 : "";
    const mimeType = typeof body.mimeType === "string" ? body.mimeType : "image/jpeg";
    const clientAds = Array.isArray(body.ads) ? body.ads : [];

    if (!imageBase64) {
      return jsonResponse({ error: "Please select an image to search." }, 400);
    }

    const geminiKey = String(env.GEMINI_API_KEY || "").trim();
    if (!geminiKey) {
      return jsonResponse(
        { error: "GEMINI_API_KEY is not configured in Cloudflare Worker Settings." },
        503
      );
    }

    const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, "");
    const cleanMime = String(mimeType).split(";")[0] || "image/jpeg";

    const prompt = `Analyze this marketplace photo and identify the exact item shown so we can match it against Ethiopian marketplace listings.
Return JSON with:
- brand (e.g. Toyota, BYD, Hyundai, Apple, Samsung, or "")
- model (e.g. Corolla, Sealion 06 EV, Elantra, iPhone 16 Pro Max, or "")
- year (estimated year or "")
- bodyType (e.g. SUV / Crossover, Sedan, Smartphone, Sofa, Villa)
- color (primary color)
- category (one of: "Cars", "Houses", "Rentals", "Electronics", "Furniture", "Clothes", "Building Materials", "Spare Parts", "Labor & Services", "ምንአለሽ ተራ")
- subcategory (specific subcategory)
- exactQuery (2-5 word search query)
- keywords (6-10 English and Amharic keywords)
- summary (1-sentence accurate description)`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { inlineData: { mimeType: cleanMime, data: cleanBase64 } },
                { text: prompt },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                brand: { type: "STRING" },
                model: { type: "STRING" },
                year: { type: "STRING" },
                bodyType: { type: "STRING" },
                color: { type: "STRING" },
                category: { type: "STRING" },
                subcategory: { type: "STRING" },
                exactQuery: { type: "STRING" },
                keywords: { type: "ARRAY", items: { type: "STRING" } },
                summary: { type: "STRING" },
              },
            },
          },
        }),
      }
    );

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      return jsonResponse({ error: `Gemini vision error (${res.status}): ${errText.slice(0, 200)}` }, res.status);
    }

    const data = await res.json();
    const analysis = parseJsonSafe(data?.candidates?.[0]?.content?.parts?.[0]?.text) || {};
    const exactQuery =
      String(analysis.exactQuery || "").trim() ||
      [analysis.year, analysis.brand, analysis.model].filter(Boolean).join(" ") ||
      analysis.category ||
      "";

    const queryTokens = Array.from(
      new Set(
        [
          analysis.brand,
          analysis.model,
          analysis.year,
          analysis.bodyType,
          analysis.color,
          ...(Array.isArray(analysis.keywords) ? analysis.keywords : []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .split(/\s+/)
          .filter((t) => t.length >= 2)
      )
    );

    const matches = clientAds
      .map((ad) => {
        const hay = `${ad.title || ""} ${ad.category || ""} ${ad.subcategory || ""} ${ad.makeModel || ""} ${ad.brand || ""} ${ad.model || ""} ${ad.year || ""} ${ad.color || ""} ${ad.description || ""}`.toLowerCase();
        let score = 0;
        const reasons = [];

        if (analysis.category && String(ad.category || "").toLowerCase() === String(analysis.category).toLowerCase()) {
          score += 20;
          reasons.push(`Category: ${analysis.category}`);
        }
        if (analysis.brand && hay.includes(String(analysis.brand).toLowerCase())) {
          score += 35;
          reasons.push(`Brand: ${analysis.brand}`);
        }
        if (analysis.model && hay.includes(String(analysis.model).toLowerCase())) {
          score += 40;
          reasons.push(`Model: ${analysis.model}`);
        }
        for (const t of queryTokens) {
          if (hay.includes(t)) score += 6;
        }

        return {
          ad,
          matchScore: score,
          matchPercentage: Math.min(99, score),
          matchReasons: reasons.length > 0 ? reasons : ["Category & attribute match"],
        };
      })
      .filter((m) => m.matchScore >= 20)
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 24);

    return jsonResponse({
      success: true,
      analysis: { ...analysis, exactQuery },
      exactQuery,
      matches,
    });
  } catch (err) {
    return jsonResponse({ error: err?.message || "AI photo search failed." }, 500);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method === "POST" && url.pathname === "/api/ai-search") {
      return handleAiSearch(request, env);
    }
    if (request.method === "POST" && url.pathname === "/api/image-search") {
      return handleImageSearch(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};