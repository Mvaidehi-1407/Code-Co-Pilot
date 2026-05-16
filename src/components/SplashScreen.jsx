import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplashScreen({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 3200);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #030712 0%, #0f172a 50%, #030712 100%)',
        flexDirection: 'column',
        gap: 32,
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow orbs */}
      <motion.div
        style={{
          position: 'absolute',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
          top: '10%',
          left: '20%',
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        style={{
          position: 'absolute',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
          bottom: '10%',
          right: '20%',
        }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Logo */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        style={{ position: 'relative' }}
      >
        {/* Spinning ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            inset: -16,
            borderRadius: '50%',
            border: '2px solid transparent',
            borderTopColor: '#06b6d4',
            borderRightColor: 'rgba(6,182,212,0.3)',
            filter: 'drop-shadow(0 0 8px #06b6d4)',
          }}
        />
        {/* Outer ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            inset: -28,
            borderRadius: '50%',
            border: '1px solid transparent',
            borderBottomColor: '#8b5cf6',
            borderLeftColor: 'rgba(139,92,246,0.3)',
            filter: 'drop-shadow(0 0 6px #8b5cf6)',
          }}
        />
        {/* Logo circle */}
        <motion.div
          animate={{
            boxShadow: [
              '0 0 30px rgba(6,182,212,0.4)',
              '0 0 60px rgba(6,182,212,0.7)',
              '0 0 30px rgba(6,182,212,0.4)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 100,
            height: 100,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 42,
            fontWeight: 900,
            color: 'white',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '-2px',
          }}
        >
          C
        </motion.div>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        style={{ textAlign: 'center' }}
      >
        <h1 style={{
          fontSize: 36,
          fontWeight: 800,
          fontFamily: 'Inter, sans-serif',
          background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '-1px',
          marginBottom: 8,
        }}>
          Code Co-Pilot
        </h1>
        <p style={{ color: '#64748b', fontSize: 15, fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}>
          Build tools. No code required.
        </p>
      </motion.div>

      {/* Loading bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        style={{ width: 200 }}
      >
        <div style={{
          height: 3,
          background: 'rgba(255,255,255,0.08)',
          borderRadius: 2,
          overflow: 'hidden',
        }}>
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ delay: 0.9, duration: 2, ease: 'easeInOut' }}
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #06b6d4, #8b5cf6)',
              borderRadius: 2,
            }}
          />
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{
            color: '#475569',
            fontSize: 12,
            fontFamily: 'Inter, sans-serif',
            textAlign: 'center',
            marginTop: 10,
            letterSpacing: '0.1em',
          }}
        >
          Initializing AI Engine...
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
