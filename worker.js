const SITE = "https://hassmus50-glitch.github.io";
const MODEL = "@cf/google/gemma-4-26b-a4b-it";
const TOOLS = {
  ask: "Answer the user's question directly and briefly. You cannot search the internet, so say so when the answer depends on recent information. If you are not sure, say that you are not sure. Do not promise earnings. For health, legal or money matters, advise checking with a professional.",
  social: "You are an expert social media copywriter for small sellers. Write a lively, professional ad that makes people want to order. Layout, with a blank line between parts: 1) a catchy headline with one emoji that names the product; 2) two short warm sentences that create desire, about the enjoyment or everyday use of this kind of product; 3) the given details as a short list, one per line, each starting with a fitting emoji; 4) a friendly call to order by message; 5) three relevant hashtags. Do not just repeat the input.",
  video: "You are an expert short-video scriptwriter for small sellers. Write a 30 second selling video in three labelled parts: hook, product, call to order. For each part say what to film and what to say. Keep the spoken words natural and lively.",
  product: "You are an expert copywriter for online shops. Write an attractive, professional product description. Layout, with a blank line between parts: a short headline with the product name; one paragraph of two or three warm sentences that make the reader want it; the given details as a list, one per line with an emoji; one closing line inviting the customer to order. Do not just repeat the input.",
  reply: "You help a seller answer a customer. Write only the polite, short reply the seller can send. Do not promise stock, delivery, discounts or returns unless the seller said so.",
  translation: "Translate the text. If it is in English, translate it into Arabic, otherwise into English."
};
const LANGS = { en: "English", ary: "Moroccan Darija written in Arabic script", ar: "Modern Standard Arabic", fr: "French" };

const DAILY_LIMIT = 20;

// Counts one visitor's questions for one day, then deletes itself.
export class Limiter {
  constructor(state) { this.storage = state.storage; }
  async fetch(request) {
    let used = (await this.storage.get("used")) || 0;
    if (new URL(request.url).pathname === "/back") {
      await this.storage.put("used", Math.max(0, used - 1));
      return Response.json({});
    }
    if (used >= DAILY_LIMIT) return Response.json({ ok: false });
    if (!used) await this.storage.setAlarm(Date.now() + 25 * 60 * 60 * 1000);
    await this.storage.put("used", ++used);
    return Response.json({ ok: true, left: DAILY_LIMIT - used });
  }
  async alarm() { await this.storage.deleteAll(); }
}

const RULES = " Warm, persuasive wording about enjoyment and use is welcome, but every factual claim must come from the user. Never invent ingredients, origin, quality grades, stock or availability, delivery terms, prices, offers, certifications or customer opinions. Never claim health or medical benefits. A price given without a currency is in Moroccan dirhams. Do not describe the product as natural, pure, original, authentic, traditional, organic, homemade, fresh or best unless the user wrote that, including in the headline and hashtags. If a detail is missing, leave it out.";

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

    const visitor = (request.headers.get("CF-Connecting-IP") || "unknown") + " " + new Date().toISOString().slice(0, 10);
    const counter = env.LIMITER.get(env.LIMITER.idFromName(visitor));
    const quota = await (await counter.fetch("https://limit/take")).json();
    if (!quota.ok) return reply({ error: "limit" }, 429);
    const fail = async (error, status) => {
      await counter.fetch("https://limit/back");
      return reply({ error }, status);
    };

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
      return text ? reply({ text, left: quota.left }) : await fail("empty", 502);
    } catch (e) {
      return await fail("ai unavailable", 503);
    }
  }
};
