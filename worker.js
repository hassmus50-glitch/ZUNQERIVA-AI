const SITE = "https://hassmus50-glitch.github.io";
const MODEL = "@cf/google/gemma-4-26b-a4b-it";
const TOOLS = {
  ask: "Answer the user's question directly and briefly. You cannot search the internet, so say so when the answer depends on recent information. If you are not sure, say that you are not sure. Do not promise earnings. For health, legal or money matters, advise checking with a professional.",
  social: "Write a ready-to-post social media text about the idea.",
  video: "Write a short video script about the idea, with a hook, the main part and an ending.",
  product: "Write an honest product description. Do not invent features, prices or guarantees.",
  business: "Suggest 3 realistic business ideas. Do not promise earnings.",
  translation: "Translate the text. If it is in English, translate it into Arabic, otherwise into English."
};
const LANGS = { en: "English", ary: "Moroccan Darija written in Arabic script", ar: "Modern Standard Arabic", fr: "French" };

const RULES = " Use only facts given by the user. Never invent product types, ingredients, origin, prices, offers, certifications or customer opinions. Never claim health or medical benefits. If a detail is missing, leave it out.";

export default {
  async fetch(request, env) {
    const headers = {
      "Access-Control-Allow-Origin": SITE,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    const reply = (data, status = 200) => Response.json(data, { status, headers });
    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (request.method !== "POST") return reply({ ok: "ZUNQERIVA API" });
    if (request.headers.get("Origin") !== SITE) return reply({ error: "forbidden" }, 403);

    let body;
    try { body = await request.json(); } catch { return reply({ error: "bad request" }, 400); }
    const idea = String(body?.idea ?? "").trim().slice(0, 1500);
    if (!idea || !Object.hasOwn(TOOLS, body.tool)) return reply({ error: "bad request" }, 400);
    const lang = Object.hasOwn(LANGS, body.lang) ? LANGS[body.lang] : LANGS.en;
    const language = body.tool === "translation" ? "" : " Answer in " + lang + ".";

    try {
      const out = await env.AI.run(MODEL, {
        messages: [
          { role: "system", content: TOOLS[body.tool] + language + " Plain text, no markdown." + (body.tool === "ask" ? "" : RULES) },
          { role: "user", content: idea }
        ],
        max_completion_tokens: 700,
        chat_template_kwargs: { enable_thinking: false }
      });
      const text = out?.choices?.[0]?.message?.content ?? out?.response;
      return text ? reply({ text }) : reply({ error: "empty" }, 502);
    } catch (e) {
      return reply({ error: "ai unavailable" }, 503);
    }
  }
};
