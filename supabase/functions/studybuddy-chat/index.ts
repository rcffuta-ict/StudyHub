const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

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

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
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
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed. Use POST." }, 405);
  }

  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    return jsonResponse({ error: "GEMINI_API_KEY is not configured." }, 500);
  }

  let payload: { messages?: ChatMessage[]; course?: string; courseInfo?: CourseInfo };
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON request body." }, 400);
  }

  const rawMessages = Array.isArray(payload?.messages) ? payload.messages : [];
  if (rawMessages.length === 0) {
    return jsonResponse({ error: "The messages array must not be empty." }, 400);
  }

  const contents = rawMessages
    .map((m) => {
      const text = buildMessageText(m);
      const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];
      if (text) parts.push({ text });
      if (Array.isArray(m.files)) {
        for (const f of m.files) {
          if (f.data && f.mimeType) {
            parts.push({ inlineData: { mimeType: f.mimeType, data: f.data } });
          }
        }
      }
      if (parts.length === 0) return null;
      return {
        role: m.role === "bot" || m.role === "model" ? "model" : "user",
        parts,
      };
    })
    .filter((entry): entry is { role: string; parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> } => entry !== null);

  if (contents.length === 0) {
    return jsonResponse({ error: "No non-empty messages to process." }, 400);
  }

  const course = typeof payload?.course === "string" ? payload.course : "";
  const courseInfo = payload?.courseInfo && typeof payload.courseInfo === "object" ? payload.courseInfo : undefined;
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
      const msg = geminiData?.error?.message || `Gemini API error (${geminiRes.status})`;
      return jsonResponse({ error: msg }, geminiRes.status >= 500 ? 502 : geminiRes.status);
    }

    const replyParts = geminiData?.candidates?.[0]?.content?.parts;
    const reply = Array.isArray(replyParts)
      ? replyParts.map((p: { text?: string }) => p.text || "").join("").trim()
      : "";

    if (!reply) {
      return jsonResponse({ error: "Gemini returned an empty response." }, 502);
    }

    return jsonResponse({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to reach Gemini API.";
    return jsonResponse({ error: message }, 502);
  }
});
