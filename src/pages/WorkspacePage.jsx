import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send, Sparkles, RotateCcw, Download, Copy,
  Eye, Code2, CheckCircle2, Zap, AlertCircle
} from "lucide-react";
import { useApp } from "../context/AppContext";
import {
  classifyIntent,
  generateClarifyingQuestion,
  generateToolCode,
  refineToolCode,
  TOOL_TYPES,
} from "../services/aiService";

const PHASE = {
  IDLE: "idle",
  CLARIFYING: "clarifying",
  GENERATING: "generating",
  PREVIEW: "preview",
  REFINING: "refining",
};

const PHASE_LABEL = {
  idle: "Ready",
  clarifying: "Clarifying",
  generating: "Generating…",
  preview: "Preview Ready",
  refining: "Refining…",
};

// ── Typing indicator ──────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "4px 0" }}>
      <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#8b5cf6,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>🤖</div>
      <div style={{ padding: "12px 16px", background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: "4px 16px 16px 16px" }}>
        <div className="thinking-dots"><span>•</span><span>•</span><span>•</span></div>
      </div>
    </div>
  );
}

// ── Chat message ──────────────────────────────────────────────────
function Message({ msg }) {
  const isUser = msg.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: "flex", gap: 12, alignItems: "flex-start", flexDirection: isUser ? "row-reverse" : "row" }}
    >
      <div style={{ width: 32, height: 32, borderRadius: "50%", background: isUser ? "linear-gradient(135deg,#06b6d4,#0891b2)" : "linear-gradient(135deg,#8b5cf6,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>
        {isUser ? "👤" : "🤖"}
      </div>
      <div style={{ maxWidth: "80%", padding: "12px 16px", background: isUser ? "rgba(6,182,212,0.08)" : "rgba(139,92,246,0.08)", border: `1px solid ${isUser ? "rgba(6,182,212,0.15)" : "rgba(139,92,246,0.15)"}`, borderRadius: isUser ? "16px 4px 16px 16px" : "4px 16px 16px 16px", fontSize: 14, lineHeight: 1.65, color: "var(--text-secondary)", whiteSpace: "pre-wrap" }}>
        {!isUser && msg.type === "tool_ready" && (
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8, fontSize: 11, fontWeight: 700, color: "#10b981", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            <CheckCircle2 size={11} /> Tool Generated
          </div>
        )}
        {!isUser && msg.type !== "tool_ready" && (
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6, fontSize: 11, fontWeight: 600, color: "var(--violet-light)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            <Sparkles size={10} /> AI Co-Pilot
          </div>
        )}
        {msg.text}
      </div>
    </motion.div>
  );
}

// ── Suggestion chip ───────────────────────────────────────────────
function SuggestionChip({ text, onClick }) {
  return (
    <button
      onClick={() => onClick(text)}
      style={{ padding: "9px 14px", background: "rgba(6,182,212,0.06)", border: "1px solid rgba(6,182,212,0.15)", borderRadius: 10, color: "var(--text-secondary)", fontSize: 13, cursor: "pointer", textAlign: "left", fontFamily: "var(--font-sans)", transition: "all 0.15s", width: "100%" }}
      onMouseEnter={e => e.currentTarget.style.background = "rgba(6,182,212,0.12)"}
      onMouseLeave={e => e.currentTarget.style.background = "rgba(6,182,212,0.06)"}
    >
      {text}
    </button>
  );
}

// ── Main Workspace ────────────────────────────────────────────────
export default function WorkspacePage() {
  const {
    activeConversation, activeConversationId,
    createConversation, updateConversation, addMessage,
  } = useApp();

  const [input, setInput] = useState("");
  const [phase, setPhase] = useState(PHASE.IDLE);
  const [typing, setTyping] = useState(false);
  const [previewTab, setPreviewTab] = useState("preview");
  const [clarifyCount, setClarifyCount] = useState(0);
  const [copied, setCopied] = useState(false);

  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  const conv = activeConversation;
  const messages = conv?.messages || [];
  const generatedCode = conv?.generatedCode || "";

  // Check if API key is configured
  const hasApiKey = !!import.meta.env.VITE_OPENROUTER_API_KEY;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const pushMessage = useCallback((convId, text, role = "ai", extra = {}) => {
    addMessage(convId, { id: Date.now(), role, text, ...extra });
  }, [addMessage]);

  // ── Send handler ─────────────────────────────────────────────
  async function handleSend() {
    if (!input.trim() || typing) return;
    const text = input.trim();
    setInput("");

    let convId = activeConversationId;
    if (!convId) convId = createConversation();

    addMessage(convId, { id: Date.now(), role: "user", text });
    setTyping(true);

    try {
      // PREVIEW mode → refinement
      if (phase === PHASE.PREVIEW && generatedCode) {
        setPhase(PHASE.REFINING);
        const updated = await refineToolCode(generatedCode, text);
        updateConversation(convId, { generatedCode: updated });
        pushMessage(convId, "🔧 Done! Tool updated based on your feedback.", "ai", { type: "tool_ready" });
        setPhase(PHASE.PREVIEW);
        return;
      }

      // IDLE / fresh start → classify intent
      if (phase === PHASE.IDLE) {
        const toolType = await classifyIntent(text);
        updateConversation(convId, { toolType, title: text.slice(0, 42) });

        // CHAT type → respond conversationally, stay IDLE
        if (toolType === TOOL_TYPES.CHAT) {
          pushMessage(convId, "Hey! 👋 I'm your AI tool builder. Describe a tool you'd like — like a BMI calculator, attendance tracker, or expense breakdown — and I'll build it for you in seconds!");
          return;
        }

        setPhase(PHASE.CLARIFYING);
        setClarifyCount(0);
        const q = await generateClarifyingQuestion(text, toolType, 0);
        pushMessage(convId, q);
        setClarifyCount(1);
        return;
      }

      // CLARIFYING → ask 2nd question or generate
      if (phase === PHASE.CLARIFYING) {
        const toolType = conv?.toolType || TOOL_TYPES.UNKNOWN;

        if (clarifyCount < 2) {
          const q = await generateClarifyingQuestion(text, toolType, clarifyCount);
          pushMessage(convId, q);
          setClarifyCount(c => c + 1);
        } else {
          setPhase(PHASE.GENERATING);
          pushMessage(convId, "⚙️ Perfect! Building your tool now — this usually takes 5–10 seconds…");
          const allMsgs = [...(conv?.messages || []), { role: "user", text }];
          const code = await generateToolCode(allMsgs, toolType);

          if (code) {
            updateConversation(convId, { generatedCode: code });
            pushMessage(convId, "✅ Your tool is ready! See the preview panel →\n\nType any feedback to refine it (e.g. \"change the button color\", \"add a reset button\").", "ai", { type: "tool_ready" });
            setPhase(PHASE.PREVIEW);
          } else {
            pushMessage(convId, "⚠️ API key not configured. Add VITE_OPENROUTER_API_KEY to your .env file to generate real tools.");
            setPhase(PHASE.IDLE);
          }
        }
      }
    } catch (err) {
      const msg = err.message === "NO_KEY"
        ? "⚠️ No API key found. Add your OpenRouter API key to the .env file as VITE_OPENROUTER_API_KEY."
        : `Something went wrong: ${err.message}. Please try again.`;
      pushMessage(convId, msg);
      setPhase(PHASE.IDLE);
    } finally {
      setTyping(false);
      inputRef.current?.focus();
    }
  }

  function handleExport() {
    if (!generatedCode) return;
    const blob = new Blob([generatedCode], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${conv?.title || "tool"}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleCopy() {
    if (!generatedCode) return;
    await navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleReset() {
    if (!activeConversationId) return;
    updateConversation(activeConversationId, {
      messages: [],
      generatedCode: "",
      toolType: TOOL_TYPES.UNKNOWN,
    });
    setPhase(PHASE.IDLE);
    setClarifyCount(0);
  }

  return (
    <div style={{ flex: 1, display: "flex", height: "calc(100vh - var(--nav-height))", overflow: "hidden" }}>

      {/* ── LEFT: Chat Panel ── */}
      <div style={{ flex: "0 0 420px", display: "flex", flexDirection: "column", borderRight: "1px solid rgba(255,255,255,0.06)", background: "rgba(15,23,42,0.4)" }}>

        {/* Chat header */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{conv?.title || "New Conversation"}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3 }}>
              <div className="status-dot active" />
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{PHASE_LABEL[phase]}</span>
              {conv?.toolType && conv.toolType !== TOOL_TYPES.UNKNOWN && conv.toolType !== TOOL_TYPES.CHAT && (
                <span className="badge badge-cyan" style={{ fontSize: 10 }}>{conv.toolType}</span>
              )}
            </div>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleReset} className="btn btn-ghost btn-icon" title="Reset conversation" aria-label="Reset">
            <RotateCcw size={14} />
          </motion.button>
        </div>

        {/* API key warning banner */}
        {!hasApiKey && (
          <div style={{ padding: "10px 16px", background: "rgba(245,158,11,0.06)", borderBottom: "1px solid rgba(245,158,11,0.12)", display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#fcd34d" }}>
            <AlertCircle size={13} />
            <span>Add <code style={{ background: "rgba(255,255,255,0.06)", padding: "1px 5px", borderRadius: 4 }}>VITE_OPENROUTER_API_KEY</code> to .env for live AI generation.</span>
          </div>
        )}

        {/* Messages */}
        <div className="chat-scroll" style={{ flex: 1, padding: "20px", display: "flex", flexDirection: "column", gap: 16 }}>
          {messages.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ margin: "auto", textAlign: "center", padding: 24 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>💬</div>
              <h3 style={{ fontSize: 17, marginBottom: 8 }}>Start a Conversation</h3>
              <p style={{ fontSize: 14, maxWidth: 280, margin: "0 auto 20px" }}>Describe the tool you need in plain language. No coding required.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  "I need a BMI calculator for my clinic",
                  "Build an attendance tracker for 60 students",
                  "Create a monthly expense breakdown tool",
                ].map(s => <SuggestionChip key={s} text={s} onClick={t => setInput(t)} />)}
              </div>
            </motion.div>
          )}
          {messages.map(m => <Message key={m.id} msg={m} />)}
          {typing && <TypingIndicator />}
          <div ref={chatEndRef} />
        </div>

        {/* Input area */}
        <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
            <textarea
              ref={inputRef}
              id="chat-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder={phase === PHASE.PREVIEW ? "Describe a change to refine your tool…" : "Describe the tool you need…"}
              className="input"
              rows={2}
              style={{ flex: 1, resize: "none", minHeight: 56, fontSize: 14 }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSend}
              disabled={!input.trim() || typing}
              aria-label="Send message"
              style={{ width: 44, height: 44, borderRadius: 12, background: input.trim() && !typing ? "linear-gradient(135deg,#06b6d4,#8b5cf6)" : "rgba(255,255,255,0.05)", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: input.trim() && !typing ? "pointer" : "not-allowed", flexShrink: 0, boxShadow: input.trim() && !typing ? "0 0 16px rgba(6,182,212,0.3)" : "none", transition: "all 0.2s" }}
            >
              <Send size={16} color={input.trim() && !typing ? "white" : "#475569"} />
            </motion.button>
          </div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 8 }}>Enter to send · Shift+Enter for new line</div>
        </div>
      </div>

      {/* ── RIGHT: Preview Panel ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Preview header */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(15,23,42,0.3)" }}>
          <div style={{ display: "flex", gap: 4 }}>
            {[
              { id: "preview", icon: Eye, label: "Preview" },
              { id: "code", icon: Code2, label: "Code" },
            ].map(t => (
              <button
                key={t.id}
                onClick={() => setPreviewTab(t.id)}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 8, border: "none", background: previewTab === t.id ? "rgba(6,182,212,0.1)" : "none", color: previewTab === t.id ? "var(--cyan)" : "var(--text-muted)", fontSize: 13, fontWeight: previewTab === t.id ? 600 : 400, cursor: "pointer", fontFamily: "var(--font-sans)", transition: "all 0.15s" }}
              >
                <t.icon size={14} />{t.label}
              </button>
            ))}
          </div>

          {generatedCode && (
            <div style={{ display: "flex", gap: 8 }}>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={handleCopy} className="btn btn-ghost" style={{ fontSize: 12, padding: "7px 12px" }}>
                <Copy size={13} />{copied ? "Copied!" : "Copy"}
              </motion.button>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={handleExport} className="btn btn-primary" style={{ fontSize: 12, padding: "7px 14px" }}>
                <Download size={13} />Export HTML
              </motion.button>
            </div>
          )}
        </div>

        {/* Preview content */}
        <div style={{ flex: 1, overflow: "hidden", padding: 20, background: "rgba(3,7,18,0.3)" }}>
          {!generatedCode ? (
            <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center" }}>
                {phase === PHASE.GENERATING || phase === PHASE.REFINING ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      style={{ width: 56, height: 56, borderRadius: "50%", border: "3px solid rgba(6,182,212,0.15)", borderTopColor: "#06b6d4", margin: "0 auto 20px" }}
                    />
                    <p style={{ color: "var(--text-muted)" }}>
                      {phase === PHASE.REFINING ? "Refining your tool…" : "Generating your tool…"}
                    </p>
                  </>
                ) : (
                  <>
                    <div style={{ fontSize: 52, marginBottom: 16 }}>⚡</div>
                    <h3 style={{ marginBottom: 8 }}>Preview Panel</h3>
                    <p style={{ fontSize: 14 }}>Your generated tool will appear here</p>
                    <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
                      {["Form", "Calculator", "Filter", "Report"].map(t => (
                        <span key={t} className="badge badge-cyan" style={{ fontSize: 11 }}>{t}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          ) : previewTab === "preview" ? (
            <iframe
              srcDoc={generatedCode}
              sandbox="allow-scripts allow-forms allow-modals"
              title="Generated tool preview"
              style={{ width: "100%", height: "100%", border: "none", borderRadius: 12, background: "white" }}
            />
          ) : (
            <div className="code-block" style={{ height: "100%", overflow: "auto", fontSize: 12, lineHeight: 1.7 }}>
              <pre><code>{generatedCode}</code></pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}