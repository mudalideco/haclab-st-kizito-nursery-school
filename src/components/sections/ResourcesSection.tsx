'use client';

import { motion } from 'framer-motion';
import { sectionVariants, staggerContainer, cardVariants } from '@/lib/motion';
import { MessageCircle, BookOpen, Apple, Brain } from 'lucide-react';

const resources = [
  {
    id: 1,
    title: 'Parent WhatsApp Group',
    description: 'Join our active parent community for daily updates, photos, and school announcements.',
    icon: MessageCircle,
    color: 'bg-green-100 text-green-700',
    link: 'https://chat.whatsapp.com/st-kizito-parents',
    linkText: 'Join the group',
  },
  {
    id: 2,
    title: 'Reading at Home',
    description: 'Simple tips for encouraging a love of reading in your child — even 10 minutes a day makes a difference.',
    icon: BookOpen,
    color: 'bg-primary/10 text-primary',
    linkText: 'Read tips',
  },
  {
    id: 3,
    title: 'Nutrition Guide',
    description: 'Healthy snack ideas and lunchbox suggestions to fuel your child\'s learning and growth.',
    icon: Apple,
    color: 'bg-secondary/10 text-secondary',
    linkText: 'View guide',
  },
  {
    id: 4,
    title: 'Development Milestones',
    description: 'What to expect at each age — language, motor skills, social development, and when to seek guidance.',
    icon: Brain,
    color: 'bg-accent/20 text-foreground',
    linkText: 'Learn more',
  },
];

export default function ResourcesSection() {
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionVariants}
        >
          <p className="font-accent text-secondary font-semibold text-sm uppercase tracking-widest mb-4">
            Parent Resources
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            Supporting You <span className="text-primary">Beyond</span> the Classroom
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto text-lg">
            We care about your child&apos;s growth even when they&apos;re at home. 
            Here are resources to help you along the way.
          </p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {resources.map((resource) => {
            const Icon = resource.icon;
            return (
              <motion.a
                key={resource.id}
                href={resource.link || '#'}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { type: 'spring', stiffness: 400, damping: 10 } }}
                className="rounded-2xl bg-background border border-border p-6 hover:shadow-md transition-shadow block"
              >
                <div className={`w-12 h-12 rounded-xl ${resource.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  {resource.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  {resource.description}
                </p>
                <span className="text-primary font-accent font-semibold text-sm">
                  {resource.linkText} →
                </span>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
