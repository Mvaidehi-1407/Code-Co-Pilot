import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, MessageSquare, Wrench, LayoutTemplate,
  Monitor, Download, Settings, User, ChevronLeft, ChevronRight,
  Plus, Trash2
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/workspace' },
  { id: 'conversations', label: 'Conversations', icon: MessageSquare, href: '/workspace' },
  { id: 'builder', label: 'Tool Builder', icon: Wrench, href: '/workspace' },
  { id: 'templates', label: 'Templates', icon: LayoutTemplate, href: '/templates' },
  { id: 'preview', label: 'Live Preview', icon: Monitor, href: '/workspace' },
  { id: 'export', label: 'Export', icon: Download, href: '/workspace' },
];

const BOTTOM_ITEMS = [
  { id: 'settings', label: 'Settings', icon: Settings, href: '/profile' },
  { id: 'profile', label: 'Profile', icon: User, href: '/profile' },
];

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, activeSection, setActiveSection, createConversation, conversations, setActiveConversationId, activeConversationId, deleteConversation } = useApp();
  const navigate = useNavigate();

  function handleItem(item) {
    setActiveSection(item.id);
    if (item.id === 'conversations' || item.id === 'builder' || item.id === 'preview' || item.id === 'dashboard' || item.id === 'export') {
      navigate('/workspace');
    } else {
      navigate(item.href);
    }
  }

  function handleNewConversation() {
    createConversation();
    setActiveSection('conversations');
    navigate('/workspace');
  }

  return (
    <motion.aside
      animate={{ width: sidebarOpen ? 'var(--sidebar-width)' : 'var(--sidebar-collapsed)' }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: 'sticky',
        top: 'var(--nav-height)',
        height: 'calc(100vh - var(--nav-height))',
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(16px)',
        borderRight: '1px solid rgba(6, 182, 212, 0.12)',
        overflow: 'hidden',
        zIndex: 20,
      }}
    >
      {/* Toggle Button */}
      <div style={{ padding: '16px 12px 8px', display: 'flex', justifyContent: sidebarOpen ? 'flex-end' : 'center' }}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSidebarOpen(p => !p)}
          style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            background: 'rgba(6, 182, 212, 0.08)',
            border: '1px solid rgba(6,182,212,0.15)',
            color: 'var(--cyan)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {sidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </motion.button>
      </div>

      {/* New Conversation */}
      <div style={{ padding: '4px 12px 12px' }}>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleNewConversation}
          className="btn btn-primary"
          style={{
            width: '100%',
            justifyContent: sidebarOpen ? 'flex-start' : 'center',
            padding: sidebarOpen ? '9px 14px' : '9px',
            fontSize: 13,
            gap: 8,
            overflow: 'hidden',
          }}
          title="New Conversation"
        >
          <Plus size={15} strokeWidth={2.5} />
          <AnimatePresence>
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}
              >
                New Conversation
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Navigation Items */}
      <nav style={{ flex: 1, overflow: 'hidden auto', padding: '0 8px' }}>
        {NAV_ITEMS.map(item => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <div key={item.id} className="tooltip-wrapper" style={{ marginBottom: 2 }}>
              <button
                onClick={() => handleItem(item)}
                className={`sidebar-item ${active ? 'active' : ''}`}
                style={{ justifyContent: sidebarOpen ? 'flex-start' : 'center' }}
              >
                <Icon size={18} strokeWidth={active ? 2.5 : 2} style={{ flexShrink: 0 }} />
                <AnimatePresence>
                  {sidebarOpen && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              {!sidebarOpen && <div className="tooltip">{item.label}</div>}
            </div>
          );
        })}

        {/* Recent Conversations list (only when expanded) */}
        <AnimatePresence>
          {sidebarOpen && conversations.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{ marginTop: 16 }}
            >
              <div style={{ padding: '0 4px 8px', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Recent
              </div>
              {conversations.slice(0, 5).map(conv => (
                <motion.div
                  key={conv.id}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}
                  whileHover={{ x: 2 }}
                >
                  <button
                    onClick={() => { setActiveConversationId(conv.id); setActiveSection('conversations'); navigate('/workspace'); }}
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '7px 10px',
                      background: activeConversationId === conv.id ? 'rgba(6,182,212,0.1)' : 'none',
                      border: 'none',
                      borderRadius: 8,
                      color: activeConversationId === conv.id ? 'var(--cyan)' : 'var(--text-muted)',
                      fontSize: 12.5,
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontFamily: 'var(--font-sans)',
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      textOverflow: 'ellipsis',
                    }}
                    onMouseEnter={e => { if (activeConversationId !== conv.id) e.currentTarget.style.color = 'var(--text-secondary)'; }}
                    onMouseLeave={e => { if (activeConversationId !== conv.id) e.currentTarget.style.color = 'var(--text-muted)'; }}
                  >
                    <MessageSquare size={12} style={{ flexShrink: 0 }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{conv.title}</span>
                  </button>
                  <button
                    onClick={() => deleteConversation(conv.id)}
                    style={{
                      background: 'none', border: 'none', color: 'var(--text-muted)',
                      cursor: 'pointer', padding: 4, borderRadius: 4, flexShrink: 0,
                      display: 'flex', alignItems: 'center',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--rose)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                    title="Delete conversation"
                  >
                    <Trash2 size={11} />
                  </button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Bottom Items */}
      <div style={{ padding: '8px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        {BOTTOM_ITEMS.map(item => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <div key={item.id} className="tooltip-wrapper" style={{ marginBottom: 2 }}>
              <button
                onClick={() => { setActiveSection(item.id); navigate(item.href); }}
                className={`sidebar-item ${active ? 'active' : ''}`}
                style={{ justifyContent: sidebarOpen ? 'flex-start' : 'center' }}
              >
                <Icon size={17} style={{ flexShrink: 0 }} />
                <AnimatePresence>
                  {sidebarOpen && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              {!sidebarOpen && <div className="tooltip">{item.label}</div>}
            </div>
          );
        })}
      </div>
    </motion.aside>
  );
}
