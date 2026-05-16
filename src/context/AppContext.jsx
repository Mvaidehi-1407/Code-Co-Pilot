import { createContext, useContext, useState, useCallback } from 'react';
import { TOOL_TYPES } from './constants';

export { TOOL_TYPES } from './constants';

// Export context so useApp.js can import it
export const AppContext = createContext(null);

const defaultProfile = {
  displayName: 'Alex Chen',
  username: 'alexchen',
  email: 'alex@copilot.ai',
  bio: 'Building tools without writing code.',
  avatar: null,
  theme: 'dark',
  workspaceLayout: 'split',
};

const defaultConversations = [
  {
    id: 'demo-1',
    title: 'Patient Intake Form',
    toolType: TOOL_TYPES.FORM,
    messages: [],
    generatedCode: null,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

function loadAuthUser() {
  try {
    const raw = localStorage.getItem('ccp_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AppProvider({ children }) {
  const [profile, setProfile] = useState(defaultProfile);
  const [conversations, setConversations] = useState(defaultConversations);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [authUser, setAuthUser] = useState(loadAuthUser);

  const isAuthenticated = !!authUser;

  const login = useCallback((user, token) => {
    localStorage.setItem('ccp_token', token);
    localStorage.setItem('ccp_user', JSON.stringify(user));
    setAuthUser(user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('ccp_token');
    localStorage.removeItem('ccp_user');
    setAuthUser(null);
  }, []);

  const updateProfile = useCallback((updates) => {
    setProfile(prev => ({ ...prev, ...updates }));
  }, []);

  const createConversation = useCallback(() => {
    const id = `conv-${Date.now()}`;
    const newConv = {
      id,
      title: 'New Conversation',
      toolType: TOOL_TYPES.UNKNOWN,
      messages: [],
      generatedCode: null,
      createdAt: new Date().toISOString(),
    };
    setConversations(prev => [newConv, ...prev]);
    setActiveConversationId(id);
    return id;
  }, []);

  const updateConversation = useCallback((id, updates) => {
    setConversations(prev =>
      prev.map(c => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const deleteConversation = useCallback((id) => {
    setConversations(prev => prev.filter(c => c.id !== id));
    setActiveConversationId(prev => (prev === id ? null : prev));
  }, []);

  const addMessage = useCallback((conversationId, message) => {
    setConversations(prev =>
      prev.map(c => {
        if (c.id !== conversationId) return c;
        return { ...c, messages: [...c.messages, message] };
      })
    );
  }, []);

  const activeConversation =
    conversations.find(c => c.id === activeConversationId) || null;

  return (
    <AppContext.Provider
      value={{
        authUser, isAuthenticated, login, logout,
        profile, updateProfile,
        conversations, activeConversation, activeConversationId,
        setActiveConversationId,
        createConversation, updateConversation, deleteConversation, addMessage,
        sidebarOpen, setSidebarOpen,
        activeSection, setActiveSection,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// Keep useApp here for backwards-compat (existing imports won't break)
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
