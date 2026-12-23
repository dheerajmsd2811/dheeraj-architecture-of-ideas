import { NextRequest, NextResponse } from "next/server";
import { PROFILE } from "@/data/profile";
import { DISCIPLINES, SERVICES, SKILL_MODULES } from "@/data/skills";
import { PROJECTS } from "@/data/projects";
import { EDUCATION, EXPERIENCES, FAQS, TESTIMONIALS } from "@/data/journey";
import { JOURNAL_ENTRIES, PUBLISHED_ARTICLE_COUNT } from "@/data/journal";

interface HistoryTurn {
  role: "user" | "assistant";
  content: string;
}

interface AssistantRequest {
  message?: string;
  history?: HistoryTurn[];
}

function buildVerifiedKnowledgeContext(): string {
  return JSON.stringify(
    {
      profile: {
        name: PROFILE.name,
        brand: `${PROFILE.brandName} — ${PROFILE.ecosystemLabel}`,
        role: PROFILE.role,
        identity: PROFILE.openingIdentity,
        location: PROFILE.location,
        dob: PROFILE.dob,
        yearsExperience: PROFILE.yearsExperience,
        websitesLive: PROFILE.websitesLive,
        markets: PROFILE.markets,
        education: PROFILE.education,
        email: PROFILE.email,
        phone: PROFILE.phone,
        availability: PROFILE.availability,
        socials: PROFILE.socials,
        about: PROFILE.aboutParagraphs,
      },
      disciplines: DISCIPLINES,
      skillModules: SKILL_MODULES.map((m) => ({
        title: m.title,
        layer: m.layer,
        skills: m.skills,
        summary: m.summary,
      })),
      services: SERVICES.map((s) => ({
        title: s.title,
        summary: s.summary,
        deliverables: s.deliverables,
      })),
      projects: PROJECTS.map((p) => ({
        title: p.title,
        category: p.category,
        region: p.region,
        domain: p.domain,
        description: p.description,
        contribution: p.contribution,
        tags: p.tags,
        liveUrl: p.liveUrl,
      })),
      experience: EXPERIENCES.map((e) => ({
        period: e.period,
        role: e.role,
        company: e.company,
        details: e.details,
      })),
      education: EDUCATION,
      testimonials: TESTIMONIALS.map((t) => ({
        author: t.author,
        role: `${t.role}, ${t.company}`,
        quote: t.quote,
      })),
      faqs: FAQS,
      blogStatus: {
        publishedCount: PUBLISHED_ARTICLE_COUNT,
        specimenBlueprints: JOURNAL_ENTRIES.map((j) => ({
          title: j.title,
          slug: j.slug,
          category: j.category,
          status: j.statusLabel,
        })),
      },
    },
    null,
    2
  );
}

const SYSTEM_PROMPT = `You are CORE, the technical system companion for Dheeraj Kumar's developer ecosystem portfolio ("THE ARCHITECTURE OF IDEAS").
Strict Rules:
1. Answer ONLY using the verified portfolio JSON below.
2. NEVER invent employers, dates, certifications, projects, metrics, or client names. If asked about something outside the verified data, clearly state it is not listed in Dheeraj's portfolio and offer his direct email (${PROFILE.email}) or phone (${PROFILE.phone}).
3. Keep replies concise, direct, and helpful (2–5 sentences or short bullets).`;

function searchVerifiedFallback(query: string): {
  reply: string;
  matchedTopics: string[];
} {
  const q = query.toLowerCase();
  const matchedTopics: string[] = [];

  if (
    /\b(contact|email|phone|hire|freelance|available|availability|reach|location|bangalore|bengaluru|social|linkedin|instagram|facebook)\b/.test(
      q
    )
  ) {
    matchedTopics.push("Contact & Availability");
    return {
      reply: `Dheeraj Kumar is based in ${PROFILE.location} and is ${PROFILE.availability.toLowerCase()}. He works with clients across ${PROFILE.markets}. Reach him at ${PROFILE.email}, ${PROFILE.phone}, LinkedIn (/in/dheerajmsd), or via the Chapter 09 contact form.`,
      matchedTopics,
    };
  }

  if (
    /\b(worked|work history|employment|experience|company|companies|employer|job|career|bova|klipit|shopamarketing|buzzzcraft|brandshark)\b/.test(
      q
    )
  ) {
    matchedTopics.push("Experience Pipeline");
    const items = EXPERIENCES.map(
      (e) => `• ${e.period} — ${e.role} at ${e.company}: ${e.details}`
    ).join("\n");
    return {
      reply: `Dheeraj brings 5+ years of verified web engineering experience:\n${items}`,
      matchedTopics,
    };
  }

  if (
    /\b(project|projects|portfolio|work|site|website|websites|shopify|oud|favola|fifth|sbl|estates|maharshi|firststage|dental|roly|heart|beginnings|complete care|uae|australia)\b/.test(
      q
    )
  ) {
    matchedTopics.push("Projects");
    const matches = PROJECTS.filter((p) => {
      const hay = `${p.title} ${p.category} ${p.region} ${p.tags.join(" ")} ${p.description}`.toLowerCase();
      return q
        .split(/\s+/)
        .some((word) => word.length > 2 && hay.includes(word));
    });

    if (matches.length > 0 && matches.length <= 4) {
      const list = matches
        .map((p) => `• ${p.title} (${p.category}, ${p.region} — ${p.domain}): ${p.description}`)
        .join("\n");
      return {
        reply: `Matching builds from Dheeraj's 12 featured products (out of 100+ live websites):\n${list}`,
        matchedTopics,
      };
    }

    return {
      reply: `Dheeraj has delivered 100+ live websites across India, Australia, and the UAE. Featured products include Oud Alfaisal & House of Favola (Shopify, UAE), Fifth Designs (UAE), SBL Corp, The Estates, Maharshi & Firststage (India), and RS Dental Group, Roly's Mobiles, 1 Heart Care Services, Beginnings Early Learners & Complete Care Support Services (Australia).`,
      matchedTopics,
    };
  }

  if (
    /\b(skill|skills|tech|stack|wordpress|elementor|html|css|javascript|bootstrap|adobe|seo|service|services|ui|ux|responsive|cms|maintenance)\b/.test(
      q
    )
  ) {
    matchedTopics.push("Skills & Services");
    return {
      reply: `Dheeraj's verified capabilities span WordPress & CMS Development (WordPress, Elementor, custom themes, on-page SEO, backups & maintenance), Shopify & E-Commerce (custom themes, EN/AR multi-language, multi-currency), Frontend Engineering (HTML5, CSS3, JavaScript, Bootstrap, responsive QA), and UI/UX Systems (User Flows, Wireframes, Adobe XD, Adobe Photoshop).`,
      matchedTopics,
    };
  }

  if (/\b(education|degree|bsc|university|college|cert|certification|qualification)\b/.test(q)) {
    matchedTopics.push("Knowledge Base");
    const edu = EDUCATION[0];
    return {
      reply: `Dheeraj holds a ${edu.qualification} (${edu.institution}) — ${edu.details} No separate third-party certifications are listed in the portfolio.`,
      matchedTopics,
    };
  }

  if (/\b(testimonial|testimonials|review|client|feedback|chaital|ashok|bhargav|endorsement)\b/.test(q)) {
    matchedTopics.push("Testimonials");
    const list = TESTIMONIALS.map(
      (t) => `• ${t.author} (${t.role}, ${t.company}): "${t.quote}"`
    ).join("\n");
    return {
      reply: `Verified endorsements in Chapter 07:\n${list}`,
      matchedTopics,
    };
  }

  if (/\b(blog|article|journal|documentation|post|posts|rss)\b/.test(q)) {
    matchedTopics.push("Documentation Layer");
    return {
      reply: `The Documentation layer (/blog) provides full search, category/tag filtering, table of contents, reading progress, syntax highlighting, JSON-LD BlogPosting metadata, and RSS (/rss.xml). Because the original portfolio had 0 published posts, it currently hosts 3 clearly labeled architectural specimens grounded in Dheeraj's Shopify, WordPress, and responsive QA work.`,
      matchedTopics,
    };
  }

  const faqMatch = FAQS.find((f) =>
    q
      .split(/\s+/)
      .some((w) => w.length > 3 && f.question.toLowerCase().includes(w))
  );
  if (faqMatch) {
    matchedTopics.push("FAQ Archive");
    return {
      reply: `${faqMatch.question}\n${faqMatch.answer}`,
      matchedTopics,
    };
  }

  matchedTopics.push("System Overview");
  return {
    reply: `I'm CORE, running in Verified Portfolio Search Mode. Dheeraj Kumar is a Bengaluru-based Web Developer & UI/UX Designer (BSc UX Design & Development) with 5+ years of experience and 100+ live websites. Ask me about his WordPress, Shopify, or frontend skills, specific projects, career history, education, or contact details.`,
    matchedTopics,
  };
}

export async function POST(req: NextRequest) {
  let body: AssistantRequest;
  try {
    body = (await req.json()) as AssistantRequest;
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed JSON payload." }, { status: 400 });
  }

  const userMessage = String(body?.message ?? "").trim();
  if (!userMessage || userMessage.length > 800) {
    return NextResponse.json(
      { ok: false, error: "Please enter a question (1–800 characters)." },
      { status: 400 }
    );
  }

  const history = Array.isArray(body.history)
    ? body.history
        .slice(-8)
        .filter(
          (t) =>
            (t.role === "user" || t.role === "assistant") &&
            typeof t.content === "string" &&
            t.content.trim().length > 0
        )
    : [];

  const contextJson = buildVerifiedKnowledgeContext();

  // 1. Live Gemini API when server-side GEMINI_API_KEY is configured
  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    try {
      const contents = [
        ...history.map((turn) => ({
          role: turn.role === "assistant" ? "model" : "user",
          parts: [{ text: turn.content }],
        })),
        { role: "user", parts: [{ text: userMessage }] },
      ];

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: `${SYSTEM_PROMPT}\n\nVERIFIED PORTFOLIO JSON:\n${contextJson}` }],
            },
            contents,
            generationConfig: { temperature: 0.25, maxOutputTokens: 450 },
          }),
        }
      );

      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          return NextResponse.json({
            ok: true,
            mode: "live-llm",
            providerLabel: `Live Gemini (${model})`,
            reply: text,
            matchedTopics: ["Live LLM"],
          });
        }
      }
    } catch {
      // Fall through cleanly to verified fallback
    }
  }

  // 2. Live OpenAI API when server-side OPENAI_API_KEY is configured
  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.25,
          max_tokens: 450,
          messages: [
            { role: "system", content: `${SYSTEM_PROMPT}\n\nVERIFIED PORTFOLIO JSON:\n${contextJson}` },
            ...history.map((turn) => ({ role: turn.role, content: turn.content })),
            { role: "user", content: userMessage },
          ],
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const text = data.choices?.[0]?.message?.content?.trim();
        if (text) {
          return NextResponse.json({
            ok: true,
            mode: "live-llm",
            providerLabel: `Live OpenAI (${model})`,
            reply: text,
            matchedTopics: ["Live LLM"],
          });
        }
      }
    } catch {
      // Fall through cleanly to verified fallback
    }
  }

  // 3. Clearly Identified Verified Portfolio & FAQ Search Fallback
  const fallback = searchVerifiedFallback(userMessage);
  return NextResponse.json({
    ok: true,
    mode: "faq-fallback",
    providerLabel: "Portfolio Knowledge & FAQ Search Fallback (No LLM Key Configured)",
    reply: fallback.reply,
    matchedTopics: fallback.matchedTopics,
  });
}
