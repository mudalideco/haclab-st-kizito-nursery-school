'use client';

import { motion } from 'framer-motion';
import { sectionVariants } from '@/lib/motion';

export default function WelcomeSection() {
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionVariants}
        >
          {/* Decorative element */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-3xl">🌱</span>
            </div>
          </div>

          <p className="font-accent text-secondary font-semibold text-sm uppercase tracking-widest mb-4">
            A Message From Our Head Teacher
          </p>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground mb-8 leading-tight">
            Every Child Deserves a{' '}
            <span className="text-primary">Beautiful Beginning</span>
          </h2>

          <div className="relative bg-muted rounded-2xl p-8 md:p-12 mb-8">
            {/* Quote mark */}
            <div className="absolute top-4 left-6 text-6xl font-heading text-primary/20 leading-none">
              &ldquo;
            </div>

            <blockquote className="relative z-10 text-lg md:text-xl text-foreground/80 leading-relaxed italic">
              At St. Kizito, we believe that the earliest years of a child&apos;s life are the most 
              important. Here in Namugongo, we have built a place where children are not just taught — 
              they are loved, guided, and given the foundation to grow into confident, kind, and 
              curious human beings. We welcome every family as part of our extended family.
            </blockquote>
          </div>

          <div className="flex items-center justify-center gap-4">
            <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="font-heading font-bold text-primary text-xl">PM</span>
            </div>
            <div className="text-left">
              <p className="font-heading font-semibold text-foreground">Peter Mukasa</p>
              <p className="text-text-secondary text-sm">Head Teacher, St. Kizito Nursery School</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
