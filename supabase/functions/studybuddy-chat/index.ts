import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const DEFAULT_ORIGINS = [
  "http://localhost:5500",
  "http://127.0.0.1:5500",
];

const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "audio/webm",
  "audio/mp4",
  "audio/ogg",
  "audio/mpeg",
  "audio/wav",
]);

const MAX_MESSAGES = 30;
const MAX_TEXT_CHARS = 35000;
const MAX_FILES_PER_MESSAGE = 5;
const MAX_INLINE_BASE64_CHARS = 6 * 1024 * 1024;
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQUESTS = 20;

const userRateBuckets = new Map<string, number[]>();

function getAllowedOrigins(): Set<string> {
  const raw = Deno.env.get("ALLOWED_ORIGINS") || "";
  const extra = raw.split(",").map((s) => s.trim()).filter(Boolean);
  return new Set([...DEFAULT_ORIGINS, ...extra]);
}

function getCorsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("Origin") || "";
  const allowed = getAllowedOrigins();
  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
  if (origin && allowed.has(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function checkUserRateLimit(userId: string): { ok: boolean; retryAfter?: number } {
  const now = Date.now();
  const recent = (userRateBuckets.get(userId) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    const retryAfter = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - recent[0])) / 1000));
    userRateBuckets.set(userId, recent);
    return { ok: false, retryAfter };
  }
  recent.push(now);
  userRateBuckets.set(userId, recent);
  return { ok: true };
}

interface ChatFile {
  name?: string;
  size?: number;
  voice?: boolean;
  dur?: string;
  text?: string;
  mimeType?: string;
  data?: string;
}

interface ChatMessage {
  role?: string;
  text?: string;
  course?: string;
  files?: ChatFile[];
}

interface CourseInfo {
  code?: string;
  title?: string;
  dept?: string;
  level?: string;
  topics?: unknown[];
}

function jsonResponse(
  req: Request,
  body: Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...getCorsHeaders(req),
      ...extraHeaders,
      "Content-Type": "application/json",
    },
  });
}

function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function buildMessageText(msg: ChatMessage): string {
  const parts: string[] = [];
  if (msg.role !== "bot" && msg.role !== "model" && msg.course && msg.course.trim()) {
    parts.push(`[Selected course: ${msg.course.trim()}]`);
  }
  if (msg.text && msg.text.trim()) {
    parts.push(msg.text.trim());
  }

  if (Array.isArray(msg.files) && msg.files.length > 0) {
    const metaOnly = msg.files.filter((f) => !(f.text && f.text.trim()) && !(f.data && f.mimeType));
    for (const f of msg.files) {
      if (f.text && f.text.trim()) {
        const fname = f.name || "document";
        parts.push(`[The user attached "${fname}". Below is the extracted text from that document:]\n---\n${f.text.trim().slice(0, 25000)}\n---`);
      }
    }
    if (metaOnly.length > 0) {
      const fileNotes = metaOnly.map((f) => {
        if (f.voice) {
          return f.dur ? `Voice note (${f.dur})` : "Voice note";
        }
        const name = f.name || "attachment";
        const size = formatFileSize(f.size);
        return size ? `${name} (${size})` : name;
      });
      parts.push(`[Attached files: ${fileNotes.join(", ")}]`);
    }
  }

  return parts.join("\n\n");
}

function buildSystemInstruction(course?: string, courseInfo?: CourseInfo): string {
  const activeCourse = (courseInfo?.code || course || "").trim();
  let courseContext: string;
  if (activeCourse) {
    const details: string[] = [`Course code: ${activeCourse}`];
    if (courseInfo?.title) details.push(`Course title: ${courseInfo.title}`);
    if (courseInfo?.dept) details.push(`Department: ${courseInfo.dept}`);
    if (courseInfo?.level) details.push(`Level: ${courseInfo.level}`);
    if (Array.isArray(courseInfo?.topics) && courseInfo.topics.length > 0) {
      const topicNames = courseInfo.topics
        .map((t) => (typeof t === "string" ? t : (t as { title?: string; name?: string })?.title || (t as { name?: string })?.name || ""))
        .filter(Boolean)
        .slice(0, 20);
      if (topicNames.length > 0) {
        details.push(`Topics covered: ${topicNames.join(", ")}`);
      }
    }
    courseContext = [
      `The student has selected "${activeCourse}" in the course selector, so they want to talk about this course.`,
      `Active course details — ${details.join(" | ")}.`,
      `Treat questions, quiz requests, and topic requests as being about ${activeCourse} unless the student explicitly asks about a different course.`,
    ].join(" ");
  } else {
    courseContext = `No specific course is selected ("All my courses"). Help across any university/college subject the student asks about.`;
  }

  return [
    "You are StudyBuddy, a friendly, concise academic tutor inside StudyHub.",
    "Break down complex concepts step-by-step using clear explanations, examples, and practice questions when helpful.",
    "Use clean Markdown formatting (headings, bullet points, numbered steps, and code blocks where appropriate).",
    "Write all math and chemical formulas using clean Unicode characters (e.g., H₂O, CO₂, O₂, C₆H₁₂O₆, →, ×, ÷, ², ³) instead of LaTeX $...$ or $$...$$ syntax.",
    courseContext,
    "When a message includes extracted text from an attached document, treat it as the real contents of that file and answer directly from it. Never say you can only read file metadata or ask the user to paste text that is already provided.",
    "Keep answers accurate and encourage students to double-check critical details against their lecturer's notes or course materials.",
  ].join("\n\n");
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: getCorsHeaders(req) });
  }

  if (req.method !== "POST") {
    return jsonResponse(req, { error: "Method not allowed. Use POST." }, 405);
  }

  const authHeader = req.headers.get("Authorization") || "";
  if (!authHeader.startsWith("Bearer ")) {
    return jsonResponse(req, { error: "Authentication required." }, 401);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !supabaseAnonKey) {
    console.error("Missing SUPABASE_URL or SUPABASE_ANON_KEY in Edge Function env.");
    return jsonResponse(req, { error: "Server auth configuration error." }, 500);
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return jsonResponse(req, { error: "Invalid or expired session." }, 401);
  }

  const rate = checkUserRateLimit(user.id);
  if (!rate.ok) {
    return jsonResponse(
      req,
      { error: "Too many requests. Please wait a moment and try again." },
      429,
      { "Retry-After": String(rate.retryAfter || 60) },
    );
  }

  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    console.error("GEMINI_API_KEY is not configured.");
    return jsonResponse(req, { error: "AI service is not configured." }, 500);
  }

  let payload: { messages?: ChatMessage[]; course?: string; courseInfo?: CourseInfo };
  try {
    payload = await req.json();
  } catch {
    return jsonResponse(req, { error: "Invalid JSON request body." }, 400);
  }

  const rawMessages = Array.isArray(payload?.messages) ? payload.messages : [];
  if (rawMessages.length === 0) {
    return jsonResponse(req, { error: "The messages array must not be empty." }, 400);
  }
  if (rawMessages.length > MAX_MESSAGES) {
    return jsonResponse(req, { error: `Too many messages (max ${MAX_MESSAGES}).` }, 400);
  }

  const contents: Array<{ role: string; parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> }> = [];
  for (const m of rawMessages) {
    const rawText = buildMessageText(m);
    if (rawText.length > MAX_TEXT_CHARS) {
      return jsonResponse(req, { error: `Message text exceeds ${MAX_TEXT_CHARS} characters.` }, 400);
    }
    const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];
    if (rawText) parts.push({ text: rawText });
    if (Array.isArray(m.files)) {
      if (m.files.length > MAX_FILES_PER_MESSAGE) {
        return jsonResponse(req, { error: `Too many files in one message (max ${MAX_FILES_PER_MESSAGE}).` }, 400);
      }
      for (const f of m.files) {
        if (f.data || f.mimeType) {
          const mime = String(f.mimeType || "").split(";")[0].trim().toLowerCase();
          if (!ALLOWED_MIME_TYPES.has(mime)) {
            return jsonResponse(req, { error: "Unsupported attachment MIME type." }, 400);
          }
          if (typeof f.data !== "string" || f.data.length === 0 || f.data.length > MAX_INLINE_BASE64_CHARS) {
            return jsonResponse(req, { error: "Attachment exceeds size limit." }, 400);
          }
          parts.push({ inlineData: { mimeType: mime, data: f.data } });
        }
      }
    }
    if (parts.length > 0) {
      contents.push({
        role: m.role === "bot" || m.role === "model" ? "model" : "user",
        parts,
      });
    }
  }

  if (contents.length === 0) {
    return jsonResponse(req, { error: "No non-empty messages to process." }, 400);
  }

  const course = typeof payload?.course === "string" ? payload.course.slice(0, 40) : "";
  const courseInfo = payload?.courseInfo && typeof payload.courseInfo === "object"
    ? {
        code: typeof payload.courseInfo.code === "string" ? payload.courseInfo.code.slice(0, 40) : undefined,
        title: typeof payload.courseInfo.title === "string" ? payload.courseInfo.title.slice(0, 200) : undefined,
        dept: typeof payload.courseInfo.dept === "string" ? payload.courseInfo.dept.slice(0, 200) : undefined,
        level: typeof payload.courseInfo.level === "string" ? payload.courseInfo.level.slice(0, 40) : undefined,
        topics: Array.isArray(payload.courseInfo.topics) ? payload.courseInfo.topics.slice(0, 20) : undefined,
      }
    : undefined;
  const geminiUrl =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";

  try {
    const geminiRes = await fetch(geminiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildSystemInstruction(course, courseInfo) }],
        },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1500,
        },
      }),
    });

    const geminiData = await geminiRes.json().catch(() => null);

    if (!geminiRes.ok) {
      console.error("Gemini API error:", geminiRes.status, geminiData?.error?.message || "unknown");
      return jsonResponse(req, { error: "Could not generate a response. Please try again." }, 502);
    }

    const replyParts = geminiData?.candidates?.[0]?.content?.parts;
    const reply = Array.isArray(replyParts)
      ? replyParts.map((p: { text?: string }) => p.text || "").join("").trim()
      : "";

    if (!reply) {
      return jsonResponse(req, { error: "AI returned an empty response. Please try again." }, 502);
    }

    return jsonResponse(req, { reply });
  } catch (err) {
    console.error("Failed to reach Gemini API:", err instanceof Error ? err.message : err);
    return jsonResponse(req, { error: "Failed to reach AI service. Please try again." }, 502);
  }
});
