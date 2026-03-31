'use client';

import { motion } from 'framer-motion';
import { sectionVariants, staggerContainer, cardVariants } from '@/lib/motion';

const programs = [
  {
    id: 'baby',
    name: 'Baby Class',
    age: '2–3 years',
    emoji: '🧸',
    description: 'Gentle introduction to learning through play, sensory exploration, and social bonding in a safe, nurturing environment.',
    activities: ['Sensory play', 'Story time', 'Music & movement', 'Basic social skills'],
    color: 'bg-primary/10 border-primary/20',
    badgeColor: 'bg-primary text-white',
  },
  {
    id: 'middle',
    name: 'Middle Class',
    age: '3–4 years',
    emoji: '🎨',
    description: 'Building curiosity through creative activities, early numeracy, language development, and cooperative play.',
    activities: ['Art & crafts', 'Number games', 'Phonics', 'Outdoor exploration'],
    color: 'bg-secondary/10 border-secondary/20',
    badgeColor: 'bg-secondary text-white',
  },
  {
    id: 'top',
    name: 'Top Class',
    age: '4–6 years',
    emoji: '📚',
    description: 'Preparing for primary school with structured learning, reading readiness, confidence building, and independence.',
    activities: ['Reading readiness', 'Writing practice', 'Science discovery', 'Leadership skills'],
    color: 'bg-accent/10 border-accent/30',
    badgeColor: 'bg-accent text-foreground',
  },
];

export default function ProgramsSection() {
  return (
    <section id="programs" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionVariants}
        >
          <p className="font-accent text-secondary font-semibold text-sm uppercase tracking-widest mb-4">
            Our Programs
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            Learning Paths for{' '}
            <span className="text-primary">Every Stage</span>
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto text-lg">
            From toddler to school-ready, each program is designed to nurture 
            your child&apos;s natural curiosity and love for learning.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {programs.map((program) => (
            <motion.div
              key={program.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02, transition: { type: 'spring', stiffness: 400, damping: 10 } }}
              className={`rounded-2xl border-2 ${program.color} p-8 transition-shadow hover:shadow-lg`}
            >
              <div className="text-4xl mb-4">{program.emoji}</div>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-3 ${program.badgeColor}`}>
                {program.age}
              </span>
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">
                {program.name}
              </h3>
              <p className="text-text-secondary mb-6 leading-relaxed">
                {program.description}
              </p>
              <ul className="space-y-2">
                {program.activities.map((activity) => (
                  <li key={activity} className="flex items-center gap-2 text-sm text-foreground/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {activity}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
