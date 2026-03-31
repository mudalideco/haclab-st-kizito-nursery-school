'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { sectionVariants } from '@/lib/motion';

const shapes = [
  { id: 1, type: 'circle', size: 80, color: 'bg-primary/20', top: '10%', left: '75%', delay: 0 },
  { id: 2, type: 'circle', size: 40, color: 'bg-accent/30', top: '20%', left: '85%', delay: 0.5 },
  { id: 3, type: 'circle', size: 120, color: 'bg-secondary/15', top: '60%', left: '80%', delay: 1 },
  { id: 4, type: 'star', size: 30, color: 'bg-accent/40', top: '15%', left: '60%', delay: 0.3 },
  { id: 5, type: 'circle', size: 60, color: 'bg-primary/15', top: '70%', left: '10%', delay: 0.7 },
  { id: 6, type: 'circle', size: 50, color: 'bg-secondary/20', top: '40%', left: '90%', delay: 1.2 },
];

function FloatingShape({ shape, mouseX, mouseY }: { shape: typeof shapes[0]; mouseX: number; mouseY: number }) {
  const dx = mouseX !== 0 ? (mouseX - (typeof window !== 'undefined' ? window.innerWidth : 0) / 2) / 50 : 0;
  const dy = mouseY !== 0 ? (mouseY - (typeof window !== 'undefined' ? window.innerHeight : 0) / 2) / 50 : 0;
  const offsetX = dx * (shape.size / 40);
  const offsetY = dy * (shape.size / 40);

  return (
    <motion.div
      className={`absolute rounded-full ${shape.color} pointer-events-none`}
      style={{
        width: shape.size,
        height: shape.size,
        top: shape.top,
        left: shape.left,
        x: offsetX,
        y: offsetY,
      }}
      animate={{
        y: [0, -15, 0],
        x: [0, 8, 0],
      }}
      transition={{
        duration: 4 + shape.delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-background"
      onMouseMove={handleMouseMove}
    >
      {/* Floating organic shapes */}
      {shapes.map((shape) => (
        <FloatingShape key={shape.id} shape={shape} mouseX={mousePos.x} mouseY={mousePos.y} />
      ))}

      {/* Decorative gradient blob */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-bl from-primary/10 via-accent/5 to-transparent rounded-bl-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32">
        <motion.div
          className="max-w-2xl"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          {/* Eyebrow text */}
          <motion.p
            className="font-accent text-secondary font-semibold text-lg mb-4 tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            ✦ Welcome to St. Kizito Nursery School
          </motion.p>

          {/* Main heading */}
          <motion.h1
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-foreground mb-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Where Little{' '}
            <span className="text-primary">Hearts</span>{' '}
            <span className="text-secondary">Grow</span> Big
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg md:text-xl text-text-secondary max-w-lg mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            Nurturing young minds in Namugongo with faith-based values, 
            holistic learning, and a safe environment where every child thrives.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <motion.a
              href="#visit"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-heading font-semibold text-lg rounded-full shadow-lg shadow-primary/25"
              whileHover={{ scale: 1.05, transition: { type: 'spring', stiffness: 400, damping: 10 } }}
              whileTap={{ scale: 0.98 }}
            >
              Begin Their Journey
            </motion.a>
            <motion.a
              href="#programs"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary/30 text-primary font-heading font-semibold text-lg rounded-full"
              whileHover={{ scale: 1.03, borderColor: 'var(--color-primary)', transition: { type: 'spring', stiffness: 400, damping: 10 } }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Programs
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom decorative wave */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-muted/50 to-transparent" />
    </section>
  );
}
