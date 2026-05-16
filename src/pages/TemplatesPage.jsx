import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, GraduationCap, BarChart2, Leaf, Scale, FlaskConical, ArrowRight, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TEMPLATES = [
  {
    category: 'Healthcare', icon: Stethoscope, color: '#f43f5e', badge: 'badge-rose',
    tools: [
      { name: 'Patient Intake Form', desc: 'Age, weight, BP, symptoms — with BMI calculation and BP flag.', prompt: 'I need a patient intake form with BMI calculator and high blood pressure alert. Show results only, no saving. Include a print button.' },
      { name: 'Medicine Reminder', desc: 'Check off daily medicines and track pending doses.', prompt: 'I need a medicine reminder tool. My mother takes 6 medicines at different times. I want to check off each as she takes it and see what is still pending.' },
    ],
  },
  {
    category: 'Education', icon: GraduationCap, color: '#06b6d4', badge: 'badge-cyan',
    tools: [
      { name: 'Attendance Tracker', desc: 'Mark present/absent daily and flag students below 75%.', prompt: 'I have 4 classes with 60 students each. I want to mark attendance daily and get a warning when a student crosses the 75% absence threshold.' },
      { name: 'Quiz Generator', desc: 'Paste notes → get 10 MCQs with answer key, printable.', prompt: 'I teach history and want to paste my lesson notes and get 10 multiple choice questions with an answer key that I can print.' },
    ],
  },
  {
    category: 'Business', icon: BarChart2, color: '#8b5cf6', badge: 'badge-violet',
    tools: [
      { name: 'Expense Splitter', desc: 'Paste bank data → visual breakdown by category.', prompt: 'I want to paste my monthly expenses and see a visual breakdown by category: food, staff, electricity, and rent.' },
      { name: 'Sales Report Builder', desc: 'Paste weekly numbers → formatted report with totals.', prompt: 'I spend 3 hours making weekly sales reports. I want to paste this week\'s numbers and get a clean report with totals, best performer, and trend.' },
    ],
  },
  {
    category: 'Agriculture', icon: Leaf, color: '#10b981', badge: 'badge-emerald',
    tools: [
      { name: 'Crop Yield Calculator', desc: 'Compare yield per acre and profit across plots.', prompt: 'I grow wheat and rice on different plots. I want to calculate yield per acre and profit after subtracting seed and water costs for each plot.' },
      { name: 'Irrigation Scheduler', desc: 'Weekly schedule for which farm needs water on which day.', prompt: 'I manage water for 12 farmers. Each crop needs water at different intervals. I want a weekly schedule showing which farm needs water on which day.' },
    ],
  },
  {
    category: 'Legal', icon: Scale, color: '#f59e0b', badge: 'badge-amber',
    tools: [
      { name: 'Document Checklist', desc: 'Select certificate type → see exact required documents.', prompt: 'Citizens come for 8 types of certificates. I want to select a certificate type and see the exact document checklist so I stop sending people home.' },
      { name: 'Case Status Tracker', desc: 'Track 40+ cases with hearing dates and pending tasks.', prompt: 'I handle 40 active cases. I need to track hearing dates, pending tasks, and client follow-ups and see what is due this week.' },
    ],
  },
  {
    category: 'Research', icon: FlaskConical, color: '#06b6d4', badge: 'badge-cyan',
    tools: [
      { name: 'Lab Data Filter', desc: 'Filter 500-row data tables and highlight outliers.', prompt: 'After experiments I get 500 rows of data. I need to filter samples below a threshold and highlight outliers automatically.' },
      { name: 'Survey Analyzer', desc: 'Find patterns in survey responses by question and group.', prompt: 'I have 200 survey responses about student mental health. I want to find which questions got the most negative responses and from which age group.' },
    ],
  },
];

export default function TemplatesPage() {
  const navigate = useNavigate();
  const { createConversation, addMessage, setActiveConversationId } = useApp();

  function useTemplate(prompt) {
    const id = createConversation();
    setActiveConversationId(id);
    addMessage(id, { id: Date.now(), role: 'user', text: prompt });
    navigate('/workspace');
  }

  return (
    <div style={{ flex: 1, padding: '40px 24px', maxWidth: 1100, margin: '0 auto', width: '100%' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ marginBottom: 40, textAlign: 'center' }}>
          <h1 style={{ marginBottom: 10 }}>Template <span className="gradient-text">Library</span></h1>
          <p style={{ maxWidth: 520, margin: '0 auto' }}>12 ready-to-use prompts across 6 domains — click any card to start building instantly.</p>
        </div>

        {TEMPLATES.map((cat, ci) => {
          const Icon = cat.icon;
          return (
            <motion.div key={cat.category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: ci * 0.06 }} style={{ marginBottom: 48 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${cat.color}18`, border: `1px solid ${cat.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} style={{ color: cat.color }} />
                </div>
                <h2 style={{ fontSize: 18 }}>{cat.category}</h2>
                <span className={`badge ${cat.badge}`}>{cat.tools.length} templates</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
                {cat.tools.map((tool, ti) => (
                  <motion.div key={tool.name} whileHover={{ y: -4, boxShadow: `0 16px 32px rgba(0,0,0,0.3), 0 0 12px ${cat.color}15` }} className="glass-card" style={{ padding: '22px 24px', cursor: 'pointer' }} onClick={() => useTemplate(tool.prompt)}>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8, color: 'var(--text-primary)' }}>{tool.name}</div>
                    <p style={{ fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>{tool.desc}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: cat.color, fontWeight: 600 }}>
                      <Zap size={12} /> Use Template <ArrowRight size={12} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
