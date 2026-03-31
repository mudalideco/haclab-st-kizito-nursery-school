'use client';

import { motion } from 'framer-motion';
import { sectionVariants, staggerContainer, cardVariants } from '@/lib/motion';

const terms = [
  {
    term: 'Term 1',
    period: 'February — April',
    events: ['Opening: Feb 3', 'Mid-term break: March 10-14', 'Closing: April 11'],
  },
  {
    term: 'Term 2',
    period: 'May — July',
    events: ['Opening: May 5', 'Sports Day: June 14', 'Closing: July 18'],
  },
  {
    term: 'Term 3',
    period: 'September — November',
    events: ['Opening: Sep 1', 'Concert Day: Oct 25', 'Closing: Nov 28'],
  },
];

const fees = [
  {
    program: 'Baby Class',
    fee: 'UGX 350,000',
    period: 'per term',
    includes: ['Tuition', 'Lunch', 'Learning materials', 'Nap supplies'],
  },
  {
    program: 'Middle Class',
    fee: 'UGX 380,000',
    period: 'per term',
    includes: ['Tuition', 'Lunch', 'Learning materials', 'Activity fees'],
  },
  {
    program: 'Top Class',
    fee: 'UGX 400,000',
    period: 'per term',
    includes: ['Tuition', 'Lunch', 'Learning materials', 'Primary prep'],
  },
];

export default function FeesSection() {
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
            Term Dates & Fees
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            Transparent <span className="text-primary">Planning</span> for Your Family
          </h2>
        </motion.div>

        {/* Term Calendar */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {terms.map((term) => (
            <motion.div
              key={term.term}
              variants={cardVariants}
              className="rounded-2xl bg-background border border-border p-6"
            >
              <h3 className="font-heading text-xl font-semibold text-foreground mb-1">{term.term}</h3>
              <p className="text-primary font-accent font-medium text-sm mb-4">{term.period}</p>
              <ul className="space-y-2">
                {term.events.map((event) => (
                  <li key={event} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0" />
                    {event}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Fee Structure */}
        <motion.div
          className="grid md:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {fees.map((fee) => (
            <motion.div
              key={fee.program}
              variants={cardVariants}
              className="rounded-2xl bg-background border-2 border-primary/20 p-8 text-center hover:border-primary/40 transition-colors"
            >
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-2">{fee.program}</h3>
              <div className="mb-4">
                <span className="font-heading text-4xl font-bold text-primary">{fee.fee}</span>
                <span className="text-text-secondary text-sm ml-2">/ {fee.period}</span>
              </div>
              <ul className="space-y-2 text-sm text-text-secondary">
                {fee.includes.map((item) => (
                  <li key={item} className="flex items-center justify-center gap-2">
                    <span className="text-secondary">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <p className="text-center text-text-secondary text-sm mt-8">
          Payment plans available. Contact us for sibling discounts and early registration offers.
        </p>
      </div>
    </section>
  );
}
