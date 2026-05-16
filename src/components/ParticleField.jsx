import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PARTICLE_COUNT = 40;

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  id: i,
  x: randomBetween(0, 100),
  y: randomBetween(0, 100),
  size: randomBetween(1, 3),
  duration: randomBetween(20, 50),
  delay: randomBetween(0, 10),
  opacity: randomBetween(0.1, 0.35),
  color: Math.random() > 0.5 ? '#06b6d4' : '#8b5cf6',
}));

export default function ParticleField() {
  return (
    <div className="particle-field" aria-hidden="true">
      {particles.map(p => (
        <motion.div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: p.color,
            opacity: p.opacity,
            filter: `blur(${p.size > 2 ? 1 : 0}px)`,
          }}
          animate={{
            y: [0, -30, 0, 20, 0],
            x: [0, 15, -10, 5, 0],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
