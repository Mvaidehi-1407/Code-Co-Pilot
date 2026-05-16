import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Zap, Menu, X, User, Sun, Moon, ChevronDown,
  LogIn, Settings, Bell, LogOut, Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/#features' },
  { label: 'Flashcards', href: '/#flashcards' },
  { label: 'Workspace', href: '/workspace' },
  { label: 'Templates', href: '/templates' },
];

export default function Navbar() {
  const { profile, updateProfile, isAuthenticated, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const profileRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close profile dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const initials = profile.displayName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: 'var(--nav-height)',
        display: 'flex',
        alignItems: 'center',
        backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
        background: scrolled ? 'rgba(3, 7, 18, 0.85)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.3)' : 'none',
        transition: 'all 0.3s ease',
        padding: '0 24px',
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flex: '0 0 auto' }}>
          <motion.div
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.4 }}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 16px rgba(6,182,212,0.4)',
            }}
          >
            <Zap size={18} color="white" strokeWidth={2.5} />
          </motion.div>
          <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: '-0.5px', color: 'var(--text-primary)' }}>
            Code <span style={{ background: 'linear-gradient(135deg,#06b6d4,#8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Co-Pilot</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, margin: '0 auto', flex: 1, justifyContent: 'center' }}
          className="desktop-nav"
        >
          {NAV_LINKS.map(link => {
            const active = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`animated-underline ${active ? 'active' : ''}`}
                style={{
                  padding: '6px 14px',
                  fontSize: 14,
                  fontWeight: 500,
                  color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                  borderRadius: 8,
                  transition: 'all 0.2s',
                  display: 'none',
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: '0 0 auto' }}>
          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => updateProfile({ theme: profile.theme === 'dark' ? 'light' : 'dark' })}
            className="btn btn-ghost btn-icon"
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            {profile.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </motion.button>

          {/* Login / Logout */}
          {!isAuthenticated ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn btn-ghost"
              style={{ fontSize: 13, padding: '7px 14px' }}
              onClick={() => navigate('/login')}
            >
              <LogIn size={14} />
              Login
            </motion.button>
          ) : null}

          {/* Get Started CTA */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn btn-primary"
            style={{ fontSize: 13, padding: '7px 16px' }}
            onClick={() => navigate('/workspace')}
          >
            <Sparkles size={14} />
            Get Started
          </motion.button>

          {/* Profile Avatar */}
          <div ref={profileRef} style={{ position: 'relative' }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setProfileOpen(p => !p)}
              aria-label="Open profile"
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
                border: '2px solid rgba(6,182,212,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 700,
                color: 'white',
                letterSpacing: '0.5px',
              }}
            >
              {profile.avatar ? (
                <img src={profile.avatar} alt={initials} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              ) : initials}
            </motion.button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 'calc(100% + 10px)',
                    width: 220,
                    background: 'rgba(15,23,42,0.95)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 14,
                    padding: 8,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                    zIndex: 100,
                  }}
                >
                  {/* Profile header */}
                  <div style={{ padding: '10px 12px 12px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{profile.displayName}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{profile.email}</div>
                  </div>

                  <div style={{ padding: '8px 0' }}>
                    {[
                      { icon: User, label: 'My Profile', action: () => { navigate('/profile'); setProfileOpen(false); } },
                      { icon: Settings, label: 'Settings', action: () => { navigate('/profile'); setProfileOpen(false); } },
                      { icon: Bell, label: 'Notifications', action: () => {} },
                    ].map(({ icon: Icon, label, action }) => (
                      <button
                        key={label}
                        onClick={action}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          width: '100%',
                          padding: '8px 12px',
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-secondary)',
                          fontSize: 13,
                          cursor: 'pointer',
                          borderRadius: 8,
                          transition: 'all 0.15s',
                          textAlign: 'left',
                          fontFamily: 'var(--font-sans)',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'none'}
                      >
                        <Icon size={14} />
                        {label}
                      </button>
                    ))}
                  </div>

                  <div style={{ padding: '8px 0 4px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <button
                      onClick={() => { logout(); navigate('/login'); setProfileOpen(false); }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                        padding: '8px 12px', background: 'none', border: 'none',
                        color: 'var(--rose)', fontSize: 13, cursor: 'pointer',
                        borderRadius: 8, transition: 'all 0.15s', textAlign: 'left',
                        fontFamily: 'var(--font-sans)',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(244,63,94,0.08)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'none'}
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Hamburger - mobile */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setMobileOpen(p => !p)}
            className="btn btn-ghost btn-icon mobile-only"
            aria-label="Toggle menu"
            style={{ marginLeft: 4 }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </motion.button>
        </div>
      </nav>

      {/* Desktop Nav overlay */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav a { display: block !important; }
          .desktop-nav { display: flex !important; }
          button[style*="display: none"] { display: flex !important; }
          .mobile-only { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              style={{
                position: 'fixed',
                top: 'var(--nav-height)',
                left: 0,
                right: 0,
                zIndex: 49,
                background: 'rgba(10,16,30,0.97)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                padding: '16px 24px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: 'block',
                      padding: '12px 16px',
                      color: 'var(--text-primary)',
                      fontSize: 16,
                      fontWeight: 500,
                      borderRadius: 10,
                      textDecoration: 'none',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'none'}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
