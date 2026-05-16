import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles, Zap, ArrowRight, CheckCircle, Users, Clock, TrendingUp,
  FileText, Calculator, Filter, BarChart2, HelpCircle, Download,
  Stethoscope, GraduationCap, BarChart, Leaf, Scale, FlaskConical
} from 'lucide-react';

const FEATURES = [
  { icon: FileText, name: 'Forms Generator', desc: 'Patient intake, surveys, checklists — built from a single sentence.', color: '#06b6d4' },
  { icon: Calculator, name: 'Calculator Builder', desc: 'BMI, EMI, yield — any formula, no math knowledge needed.', color: '#8b5cf6' },
  { icon: Filter, name: 'Data Filters', desc: 'Slice CSVs, explore inventories, track scores in real time.', color: '#10b981' },
  { icon: BarChart2, name: 'Reports & Dashboards', desc: 'Auto-formatted summaries with charts and key insights.', color: '#f59e0b' },
  { icon: HelpCircle, name: 'Explainability Mode', desc: 'Ask "why did you add this?" and get a plain-English answer.', color: '#f43f5e' },
  { icon: Download, name: 'One-Click Export', desc: 'Bundle your tool as a standalone HTML file — share anywhere.', color: '#06b6d4' },
];

const DOMAINS = [
  { icon: Stethoscope, label: 'Healthcare', color: '#f43f5e' },
  { icon: GraduationCap, label: 'Education', color: '#06b6d4' },
  { icon: BarChart, label: 'Business', color: '#8b5cf6' },
  { icon: Leaf, label: 'Agriculture', color: '#10b981' },
  { icon: Scale, label: 'Legal', color: '#f59e0b' },
  { icon: FlaskConical, label: 'Research', color: '#06b6d4' },
];

const STATS = [
  { value: '< 30 min', label: 'Build a tool', sub: 'vs 3–6 weeks with a developer' },
  { value: '$0', label: 'Development cost', sub: 'AI API cost only' },
  { value: '100%', label: 'Can build', sub: 'Anyone with domain expertise' },
  { value: 'Seconds', label: 'Per iteration', sub: 'vs days per change' },
];

const CONVERSATION_DEMO = [
  { role: 'user', text: 'I need a form where patients fill in age, weight, height, blood pressure, and symptoms. It should calculate BMI and flag high BP.' },
  { role: 'ai', text: "Got it! I'll build a patient intake form with BMI calculation and a BP alert.\n\nTwo quick questions:\n1. Should the form save responses, or just show results?\n2. Do you want the output printable?" },
  { role: 'user', text: 'Just show results — no saving. Yes, make it printable.' },
  { role: 'ai', text: '✅ Tool generated in 4 seconds! Your Patient Intake Form is ready with live BMI calculator and BP flag. BP above 140/90 is highlighted in red. A Print button is included.\n\nWould you like to add a diabetes risk score too?' },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] } }),
};

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <main style={{ flex: 1, width: '100%' }}>
      {/* ── HERO ── */}
      <section className="hero-bg" id="home" style={{ minHeight: '92vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px 60px' }}>
        <div style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: 24 }}
          >
            <span className="badge badge-cyan">
              <Sparkles size={10} /> AI-Powered Tool Builder · Hackathon 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            style={{ marginBottom: 20, lineHeight: 1.1 }}
          >
            Build Software Tools
            <br />
            <span className="gradient-text">Without Writing Code</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{ fontSize: 18, maxWidth: 600, margin: '0 auto 40px', color: 'var(--text-secondary)' }}
          >
            Describe your problem in plain language. Watch a working tool appear in seconds.
            No technical knowledge required — just your domain expertise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 60 }}
          >
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn btn-primary"
              style={{ fontSize: 15, padding: '13px 28px' }}
              onClick={() => navigate('/workspace')}
            >
              <Zap size={16} />
              Start Building Free
              <ArrowRight size={16} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="btn btn-ghost"
              style={{ fontSize: 15, padding: '13px 24px' }}
              onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
            >
              See Demo
            </motion.button>
          </motion.div>

          {/* Domain chips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}
          >
            {DOMAINS.map(({ icon: Icon, label, color }) => (
              <motion.div
                key={label}
                whileHover={{ scale: 1.05, y: -2 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 14px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 9999,
                  fontSize: 13,
                  color: 'var(--text-secondary)',
                  cursor: 'default',
                }}
              >
                <Icon size={13} style={{ color }} />
                {label}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ padding: '60px 24px', background: 'rgba(15,23,42,0.4)' }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ textAlign: 'center', padding: '28px 20px' }}
              >
                <div style={{ fontSize: 36, fontWeight: 900, background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 6 }}>
                  {stat.value}
                </div>
                <div style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{stat.label}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{stat.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DEMO CONVERSATION ── */}
      <section id="demo" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 48 }}
          >
            <h2 style={{ marginBottom: 12 }}>See It In <span className="gradient-text">Action</span></h2>
            <p>A real conversation between a doctor and the AI Co-Pilot.</p>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {CONVERSATION_DEMO.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                style={{
                  display: 'flex',
                  flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                  gap: 12,
                  alignItems: 'flex-start',
                }}
              >
                <div style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  background: msg.role === 'user' ? 'linear-gradient(135deg,#06b6d4,#0891b2)' : 'linear-gradient(135deg,#8b5cf6,#7c3aed)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'white',
                  flexShrink: 0,
                }}>
                  {msg.role === 'user' ? '👨‍⚕️' : '🤖'}
                </div>
                <div style={{
                  maxWidth: '78%',
                  padding: '14px 18px',
                  background: msg.role === 'user' ? 'rgba(6,182,212,0.08)' : 'rgba(139,92,246,0.08)',
                  border: `1px solid ${msg.role === 'user' ? 'rgba(6,182,212,0.15)' : 'rgba(139,92,246,0.15)'}`,
                  borderRadius: msg.role === 'user' ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: 'var(--text-secondary)',
                  whiteSpace: 'pre-wrap',
                }}>
                  {msg.role === 'ai' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, fontSize: 11, fontWeight: 600, color: 'var(--violet-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      <Sparkles size={10} /> AI Co-Pilot
                    </div>
                  )}
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginTop: 40 }}
          >
            <button
              className="btn btn-primary"
              style={{ fontSize: 15, padding: '12px 28px' }}
              onClick={() => navigate('/workspace')}
            >
              <Zap size={15} />
              Try It Yourself
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES FLASHCARDS ── */}
      <section id="flashcards" style={{ padding: '80px 24px', background: 'rgba(15,23,42,0.3)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 56 }}
          >
            <h2 style={{ marginBottom: 12 }} id="features">What Can It <span className="gradient-text">Build?</span></h2>
            <p style={{ maxWidth: 520, margin: '0 auto' }}>Six powerful tool categories — all built from plain-language descriptions.</p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.name}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={cardVariants}
                  whileHover={{ y: -8, boxShadow: `0 20px 40px rgba(0,0,0,0.4), 0 0 20px ${f.color}20` }}
                  className="glass-card"
                  style={{ padding: '28px 24px', cursor: 'default' }}
                >
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `${f.color}18`,
                    border: `1px solid ${f.color}30`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 18,
                  }}>
                    <Icon size={22} style={{ color: f.color }} />
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>{f.name}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.6 }}>{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 56 }}
          >
            <h2 style={{ marginBottom: 12 }}>How It <span className="gradient-text">Works</span></h2>
            <p>Six steps from idea to deployed tool.</p>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              { step: 1, title: 'Describe Your Problem', desc: 'Type what you need in plain English — no jargon, no technical terms. Just describe it like texting a friend.', icon: '💬' },
              { step: 2, title: 'AI Understands & Clarifies', desc: 'The AI identifies the tool type and asks 1–3 targeted questions to clarify your exact requirements.', icon: '🧠' },
              { step: 3, title: 'Tool Generated Instantly', desc: 'A fully working tool appears in the preview panel within seconds — live and interactive.', icon: '⚡' },
              { step: 4, title: 'Review & Test', desc: 'Test your tool, click every button, verify the logic. You\'re in complete control.', icon: '✅' },
              { step: 5, title: 'Refine With Feedback', desc: 'Say "add a total", "change the label", "make it red" — the AI updates only what changed.', icon: '🔄' },
              { step: 6, title: 'Export & Deploy', desc: 'One click packages your tool as a standalone HTML file. Share it, embed it, use it anywhere.', icon: '🚀' },
            ].map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                style={{ display: 'flex', gap: 24, padding: '28px 0', borderBottom: i < 5 ? '1px solid rgba(255,255,255,0.05)' : 'none', alignItems: 'flex-start' }}
              >
                <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(139,92,246,0.15))',
                    border: '1px solid rgba(6,182,212,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 24,
                  }}>
                    {step.icon}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--cyan)', letterSpacing: '0.1em' }}>STEP {step.step}</div>
                </div>
                <div style={{ paddingTop: 8 }}>
                  <h3 style={{ fontSize: 17, marginBottom: 8 }}>{step.title}</h3>
                  <p style={{ fontSize: 14 }}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        padding: '80px 24px',
        background: 'linear-gradient(135deg, rgba(6,182,212,0.06) 0%, rgba(139,92,246,0.06) 100%)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 style={{ marginBottom: 16 }}>
              Ready to Build Your First <span className="gradient-text">AI Tool?</span>
            </h2>
            <p style={{ fontSize: 17, marginBottom: 36 }}>
              No credit card. No setup. No code. Just describe what you need.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn btn-primary"
                style={{ fontSize: 16, padding: '14px 32px' }}
                onClick={() => navigate('/workspace')}
              >
                <Sparkles size={16} />
                Open Workspace
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="btn btn-ghost"
                style={{ fontSize: 16, padding: '14px 24px' }}
                onClick={() => navigate('/templates')}
              >
                Browse Templates
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: '32px 24px', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8,
              background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Zap size={14} color="white" />
            </div>
            <span style={{ fontWeight: 700, fontSize: 14 }}>Code Co-Pilot</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            PS 04 · Hackathon 2026 · AI-Powered Tool Builder
          </div>
        </div>
      </footer>
    </main>
  );
}
