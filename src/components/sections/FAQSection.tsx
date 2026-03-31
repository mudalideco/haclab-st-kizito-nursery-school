'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sectionVariants } from '@/lib/motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What age can my child start at St. Kizito?',
    answer: 'We accept children from 2 years old in our Baby Class. If your child turns 2 during the term, they can still join us. We assess each child individually to ensure they are ready for the environment.',
  },
  {
    question: 'What does my child need to bring each day?',
    answer: 'A change of clothes, a water bottle, a small snack (we also provide lunch), and a positive attitude! We provide all learning materials, art supplies, and nap supplies.',
  },
  {
    question: 'How do I communicate with my child\'s teacher?',
    answer: 'We have an active parent WhatsApp group where teachers share daily updates and photos. You can also speak with teachers during drop-off and pickup, or schedule a meeting with the head teacher anytime.',
  },
  {
    question: 'What is the sick child policy?',
    answer: 'If your child has a fever, vomiting, or contagious illness, please keep them at home until they have been symptom-free for 24 hours. This protects all children in our care. We will share any classwork they miss.',
  },
  {
    question: 'Do you offer flexible pickup times?',
    answer: 'Regular pickup is at 3:30 PM. We offer extended care until 5:00 PM for working parents at a small additional fee. Please notify us in advance if you need extended care.',
  },
  {
    question: 'Is lunch provided or do I pack it?',
    answer: 'Lunch is included in the term fees. We provide a balanced, nutritious meal daily prepared fresh on-site. Please inform us of any allergies or dietary requirements during registration.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionVariants}
        >
          <p className="font-accent text-secondary font-semibold text-sm uppercase tracking-widest mb-4">
            FAQ
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            Questions <span className="text-primary">Parents</span> Ask
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="rounded-2xl bg-surface border border-border overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors"
              >
                <span className="font-heading text-lg font-semibold text-foreground pr-4">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <ChevronDown className="w-5 h-5 text-primary flex-shrink-0" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-6 pb-6 text-text-secondary leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
