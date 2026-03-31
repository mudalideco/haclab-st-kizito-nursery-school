'use client';

import { motion } from 'framer-motion';
import { sectionVariants, staggerContainer, cardVariants } from '@/lib/motion';
import { Calendar, Music, Users, Award } from 'lucide-react';

const events = [
  {
    id: 1,
    title: 'Open Day',
    date: 'February 15, 2026',
    description: 'Prospective parents are invited to tour our facilities, meet teachers, and see our programs in action.',
    icon: Users,
    color: 'bg-primary/10 text-primary',
  },
  {
    id: 2,
    title: 'Sports Day',
    date: 'June 14, 2026',
    description: 'A fun-filled day of races, games, and teamwork. Parents are welcome to cheer from the sidelines!',
    icon: Award,
    color: 'bg-secondary/10 text-secondary',
  },
  {
    id: 3,
    title: 'End-of-Term Concert',
    date: 'October 25, 2026',
    description: 'Our children perform songs, dances, and short plays. A celebration of everything they have learned.',
    icon: Music,
    color: 'bg-accent/20 text-foreground',
  },
  {
    id: 4,
    title: 'Graduation Ceremony',
    date: 'November 28, 2026',
    description: 'Our Top Class graduates move on to primary school. A proud moment for children, parents, and teachers.',
    icon: Calendar,
    color: 'bg-primary/10 text-primary',
  },
];

export default function EventsSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionVariants}
        >
          <p className="font-accent text-secondary font-semibold text-sm uppercase tracking-widest mb-4">
            Upcoming Events
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            Celebrations & <span className="text-primary">Milestones</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {events.map((event) => {
            const Icon = event.icon;
            return (
              <motion.div
                key={event.id}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 400, damping: 10 } }}
                className="rounded-2xl bg-surface border border-border p-6 hover:shadow-lg transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl ${event.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-muted text-xs font-medium text-text-secondary mb-3">
                  {event.date}
                </span>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  {event.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {event.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
