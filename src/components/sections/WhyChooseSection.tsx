'use client';

import { motion } from 'framer-motion';
import { sectionVariants, staggerContainer, cardVariants } from '@/lib/motion';
import { Heart, Shield, Users, BookOpen, MapPin, Star } from 'lucide-react';

const differentiators = [
  {
    icon: Heart,
    title: 'Faith-Based Values',
    description: 'Christian values woven into daily life — teaching kindness, respect, and gratitude from the earliest age.',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: BookOpen,
    title: 'Holistic Curriculum',
    description: 'Beyond academics — we nurture creativity, emotional intelligence, physical development, and social skills.',
    color: 'text-secondary',
    bg: 'bg-secondary/10',
  },
  {
    icon: Shield,
    title: 'Safe Environment',
    description: 'Secure premises, trained staff, and a child-first approach that gives every parent peace of mind.',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: Star,
    title: 'Experienced Teachers',
    description: 'Qualified, passionate educators who understand early childhood development and genuinely love working with children.',
    color: 'text-secondary',
    bg: 'bg-secondary/10',
  },
  {
    icon: Users,
    title: 'Parent Community',
    description: 'Active parent WhatsApp groups, regular updates, and open communication — we partner with you in your child&apos;s growth.',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: MapPin,
    title: 'Namugongo Location',
    description: 'Conveniently located in the heart of Namugongo, easily accessible for families in the greater Kampala area.',
    color: 'text-secondary',
    bg: 'bg-secondary/10',
  },
];

export default function WhyChooseSection() {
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
            Why Choose Us
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            What Makes St. Kizito{' '}
            <span className="text-primary">Special</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {differentiators.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { type: 'spring', stiffness: 400, damping: 10 } }}
                className="rounded-2xl bg-background border border-border p-6 hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-text-secondary leading-relaxed text-sm">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
