import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, FileText, Save, Camera, Bell, Link, Lock, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProfilePage() {
  const { profile, updateProfile } = useApp();
  const [form, setForm] = useState({ ...profile });
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const fileRef = useRef(null);

  function handleSave() {
    updateProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function handleAvatar(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setForm(f => ({ ...f, avatar: ev.target.result }));
    reader.readAsDataURL(file);
  }

  const initials = form.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  const TABS = [
    { id: 'profile', label: 'Profile' },
    { id: 'account', label: 'Account Settings' },
    { id: 'notifications', label: 'Notifications' },
  ];

  return (
    <div style={{ flex: 1, padding: '40px 24px', maxWidth: 740, margin: '0 auto', width: '100%' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ marginBottom: 6 }}>Profile</h1>
        <p style={{ marginBottom: 32 }}>Manage your account and preferences.</p>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 32, borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: 0 }}>
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ padding: '10px 18px', background: 'none', border: 'none', borderBottom: activeTab === tab.id ? '2px solid var(--cyan)' : '2px solid transparent', color: activeTab === tab.id ? 'var(--cyan)' : 'var(--text-muted)', fontSize: 14, fontWeight: activeTab === tab.id ? 600 : 400, cursor: 'pointer', fontFamily: 'var(--font-sans)', transition: 'all 0.2s', marginBottom: -1 }}>
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'profile' && (
            <motion.div key="profile" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              {/* Avatar */}
              <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
                  <div style={{ position: 'relative' }}>
                    <div style={{ width: 88, height: 88, borderRadius: '50%', background: form.avatar ? 'none' : 'linear-gradient(135deg,#06b6d4,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 800, color: 'white', border: '3px solid rgba(6,182,212,0.3)', overflow: 'hidden' }}>
                      {form.avatar ? <img src={form.avatar} alt={initials} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : initials}
                    </div>
                    <button onClick={() => fileRef.current?.click()} style={{ position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: '50%', background: 'var(--bg-elevated)', border: '2px solid var(--bg-surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                      <Camera size={13} />
                    </button>
                    <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatar} style={{ display: 'none' }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 20 }}>{form.displayName}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 4 }}>@{form.username}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 2 }}>{form.email}</div>
                  </div>
                </div>
              </div>

              {/* Form fields */}
              <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
                <h3 style={{ marginBottom: 24, fontSize: 15 }}>Personal Information</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  {[
                    { label: 'Display Name', key: 'displayName', icon: User },
                    { label: 'Username', key: 'username', icon: User },
                  ].map(({ label, key, icon: Icon }) => (
                    <div key={key}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}><Icon size={13} />{label}</label>
                      <input className="input" value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 20 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}><Mail size={13} />Email</label>
                  <input className="input" value={form.email} readOnly style={{ opacity: 0.6, cursor: 'not-allowed' }} />
                </div>
                <div style={{ marginTop: 20 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}><FileText size={13} />Bio</label>
                  <textarea className="input" value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} rows={3} />
                </div>
              </div>

              {/* Preferences */}
              <div className="glass-card" style={{ padding: 28, marginBottom: 28 }}>
                <h3 style={{ marginBottom: 20, fontSize: 15 }}>Workspace Preferences</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    { label: 'Workspace Layout', key: 'workspaceLayout', options: ['split', 'focused', 'wide'] },
                  ].map(({ label, key, options }) => (
                    <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                      <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{label}</div>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {options.map(opt => (
                          <button key={opt} onClick={() => setForm(f => ({ ...f, [key]: opt }))} style={{ padding: '6px 14px', borderRadius: 8, border: `1px solid ${form[key] === opt ? 'rgba(6,182,212,0.4)' : 'rgba(255,255,255,0.08)'}`, background: form[key] === opt ? 'rgba(6,182,212,0.1)' : 'none', color: form[key] === opt ? 'var(--cyan)' : 'var(--text-muted)', fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-sans)', textTransform: 'capitalize' }}>
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={handleSave} className="btn btn-primary" style={{ fontSize: 14, padding: '12px 28px' }}>
                {saved ? <><CheckCircle size={15} />Saved!</> : <><Save size={15} />Save Changes</>}
              </motion.button>
            </motion.div>
          )}

          {activeTab === 'account' && (
            <motion.div key="account" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
                <h3 style={{ marginBottom: 20, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}><Lock size={15} />Change Password</h3>
                {['Current Password', 'New Password', 'Confirm Password'].map(label => (
                  <div key={label} style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>{label}</label>
                    <input type="password" className="input" placeholder="••••••••" />
                  </div>
                ))}
                <button className="btn btn-primary" style={{ fontSize: 13, padding: '10px 20px' }}>Update Password</button>
              </div>
              <div className="glass-card" style={{ padding: 28 }}>
                <h3 style={{ marginBottom: 16, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}><Link size={15} />Connected Integrations</h3>
                {['GitHub', 'Google Drive', 'Notion'].map(name => (
                  <div key={name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ fontSize: 14 }}>{name}</span>
                    <button className="btn btn-ghost" style={{ fontSize: 12, padding: '6px 14px' }}>Connect</button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'notifications' && (
            <motion.div key="notif" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div className="glass-card" style={{ padding: 28 }}>
                <h3 style={{ marginBottom: 20, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}><Bell size={15} />Notification Preferences</h3>
                {['Tool generation complete', 'Workspace shared with you', 'Weekly usage summary', 'Product updates & news'].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{item}</span>
                    <div onClick={e => { const el = e.currentTarget; el.dataset.on = el.dataset.on === '1' ? '0' : '1'; el.style.background = el.dataset.on === '1' ? 'var(--cyan)' : 'rgba(255,255,255,0.1)'; }} data-on="1" style={{ width: 40, height: 22, borderRadius: 11, background: 'var(--cyan)', cursor: 'pointer', transition: 'background 0.2s', position: 'relative' }}>
                      <div style={{ position: 'absolute', top: 3, left: 3, width: 16, height: 16, borderRadius: '50%', background: 'white' }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
