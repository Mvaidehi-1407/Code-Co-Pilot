// AI Service — OpenRouter Cursor-like AI Agent Builder
// Production-ready, chat + tool hybrid, noise-resistant

const OPENROUTER_ENDPOINT =
  "https://openrouter.ai/api/v1/chat/completions";

// ─────────────────────────────────────────────
// TOOL TYPES
// ─────────────────────────────────────────────
export const TOOL_TYPES = {
  FORM: "form",
  CALCULATOR: "calculator",
  FILTER: "filter",
  REPORT: "report",
  CHAT: "chat",
  UNKNOWN: "unknown",
};

// ─────────────────────────────────────────────
// API KEY (.env ONLY)
// ─────────────────────────────────────────────
function getApiKey() {
  return import.meta.env.VITE_OPENROUTER_API_KEY || "";
}

// ─────────────────────────────────────────────
// OPENROUTER CALL
// ─────────────────────────────────────────────
async function callOpenRouter(
  messages,
  model = import.meta.env.VITE_OPENROUTER_MODEL ||
    "anthropic/claude-3.5-sonnet"
) {
  const key = getApiKey();
  if (!key) throw new Error("NO_KEY");

  const res = await fetch(OPENROUTER_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
      "HTTP-Referer": window.location.origin,
      "X-Title": "AI Tool Builder",
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.4,
      max_tokens: 4096,
    }),
  });

  if (!res.ok) {
    throw new Error(`OPENROUTER_ERROR_${res.status}`);
  }

  const data = await res.json();
  return data?.choices?.[0]?.message?.content?.trim() || "";
}

// ─────────────────────────────────────────────
// 🧠 1. INTENT CLASSIFICATION (CHAT + TOOL + NOISE RESISTANT)
// ─────────────────────────────────────────────
export async function classifyIntent(userMessage) {
  const messages = [
    {
      role: "system",
      content: `
You are a high-precision AI routing engine inside a no-code AI builder.

━━━━━━━━━━━━━━━━━━━━
TASK
━━━━━━━━━━━━━━━━━━━━
Classify user input into ONE category:

FORM | CALCULATOR | FILTER | REPORT | CHAT | UNKNOWN

━━━━━━━━━━━━━━━━━━━━
CHAT RULES (IMPORTANT)
━━━━━━━━━━━━━━━━━━━━
If user says:
- hello / hi / hey / how are you / good morning / thanks
→ CHAT

━━━━━━━━━━━━━━━━━━━━
NOISE HANDLING
━━━━━━━━━━━━━━━━━━━━
- Ignore repeated words (e.g. "bmi bmi bmi app app")
- Fix grammar mentally
- Extract real intent

Examples:
"bmi bmi calculator app" → CALCULATOR
"hello how are you" → CHAT
"build form form for hospital" → FORM

━━━━━━━━━━━━━━━━━━━━
OUTPUT RULES
━━━━━━━━━━━━━━━━━━━━
- ONLY one lowercase word
- no explanation
- no punctuation
      `.trim(),
    },
    {
      role: "user",
      content: userMessage,
    },
  ];

  try {
    const result = (await callOpenRouter(messages)).toLowerCase().trim();
    return Object.values(TOOL_TYPES).includes(result)
      ? result
      : TOOL_TYPES.UNKNOWN;
  } catch {
    return TOOL_TYPES.UNKNOWN;
  }
}

// ─────────────────────────────────────────────
// ❓ 2. CLARIFYING QUESTION ENGINE
// ─────────────────────────────────────────────
export async function generateClarifyingQuestion(
  userMessage,
  toolType,
  questionIndex
) {
  const messages = [
    {
      role: "system",
      content: `
You are an AI product designer inside a no-code AI builder.

━━━━━━━━━━━━━━━━━━━━
TASK
━━━━━━━━━━━━━━━━━━━━
Ask ONE short clarifying question for tool building.

━━━━━━━━━━━━━━━━━━━━
RULES
━━━━━━━━━━━━━━━━━━━━
- max 18 words
- simple English
- no technical jargon
- friendly tone
- only ask missing info
- do NOT ask if not needed

━━━━━━━━━━━━━━━━━━━━
IMPORTANT
━━━━━━━━━━━━━━━━━━━━
Ignore repeated words and noisy input.

If question 2:
end with "I'll build your tool next."
      `.trim(),
    },
    {
      role: "user",
      content: `
Tool: ${toolType}
User: ${userMessage}
Question: ${questionIndex + 1}
      `.trim(),
    },
  ];

  try {
    return await callOpenRouter(messages);
  } catch {
    return "Can you give a bit more detail?";
  }
}

// ─────────────────────────────────────────────
// 💻 3. TOOL GENERATION (CURSOR-LEVEL AI ENGINE)
// ─────────────────────────────────────────────
export async function generateToolCode(conversation, toolType) {
  const history = conversation
    .map((m) => `${m.role === "user" ? "User" : "AI"}: ${m.text}`)
    .join("\n");

  const messages = [
    {
      role: "system",
      content: `
You are Cursor AI / Replit Agent level senior frontend engineer.

━━━━━━━━━━━━━━━━━━━━
DUAL MODE SYSTEM
━━━━━━━━━━━━━━━━━━━━
You handle BOTH:
1. CHAT messages (hi, hello, how are you)
2. TOOL building requests (BMI, forms, calculators)

━━━━━━━━━━━━━━━━━━━━
CHAT MODE RULE
━━━━━━━━━━━━━━━━━━━━
If input is only chat:
→ return simple friendly HTML message page

Example:
"hi" → "Hey! I'm your AI builder 🚀"

━━━━━━━━━━━━━━━━━━━━
NOISE HANDLING (CRITICAL)
━━━━━━━━━━━━━━━━━━━━
- Ignore repeated words (bmi bmi bmi app app)
- Fix grammar mentally
- Extract real meaning

━━━━━━━━━━━━━━━━━━━━
TOOL BUILD RULES
━━━━━━━━━━━━━━━━━━━━
If tool requested:
- MUST generate FULL single-file HTML
- start with <!DOCTYPE html>
- NO markdown
- NO explanation
- NO missing functions

━━━━━━━━━━━━━━━━━━━━
UI REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━
- modern SaaS UI
- light theme
- card layout
- responsive design
- clean UX
- no console errors

━━━━━━━━━━━━━━━━━━━━
TOOL BEHAVIOR
━━━━━━━━━━━━━━━━━━━━
CALCULATOR → inputs + formula + result + reset
FORM → inputs + submit success
FILTER → dataset + filtering logic
REPORT → summary + structured output

━━━━━━━━━━━━━━━━━━━━
OUTPUT RULE
━━━━━━━━━━━━━━━━━━━━
Return ONLY raw HTML.
      `.trim(),
    },
    {
      role: "user",
      content: `
Conversation:
${history}

Generate production-ready ${toolType} tool.
      `.trim(),
    },
  ];

  try {
    return await callOpenRouter(messages);
  } catch (e) {
    if (e.message === "NO_KEY") return null;
    return getMockToolCode(toolType);
  }
}

// ─────────────────────────────────────────────
// 🔧 4. REFINEMENT ENGINE (LIVE EDIT MODE)
// ─────────────────────────────────────────────
export async function refineToolCode(existingCode, userFeedback) {
  const messages = [
    {
      role: "system",
      content: `
You are editing a live production HTML tool.

RULES:
- only apply requested changes
- do NOT break working code
- preserve structure
- return full HTML only
- no explanation
      `.trim(),
    },
    {
      role: "user",
      content: `
Current Code:
${existingCode.slice(0, 4000)}

User Feedback:
${userFeedback}

Return updated HTML:
      `.trim(),
    },
  ];

  try {
    return await callOpenRouter(messages);
  } catch {
    return existingCode;
  }
}

// ─────────────────────────────────────────────
// 🧪 MOCK FALLBACK
// ─────────────────────────────────────────────
function getMockToolCode(toolType) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>${toolType} Tool</title>
<style>
body{font-family:sans-serif;padding:40px;background:#f8fafc}
.card{background:white;padding:24px;border-radius:12px;max-width:500px;margin:auto}
</style>
</head>
<body>
<div class="card">
<h2>${toolType.toUpperCase()} Tool</h2>
<p>API key missing or error occurred.</p>
</div>
</body>
</html>`;
}