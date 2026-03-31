'use client';

import { motion } from 'framer-motion';
import { sectionVariants } from '@/lib/motion';
import { MapPin, Calendar, FileText, Heart } from 'lucide-react';

const steps = [
  {
    number: 1,
    title: 'Visit Us',
    description: 'Come see our school in person. Walk through our classrooms, meet our teachers, and feel the warmth of St. Kizito.',
    icon: MapPin,
    color: 'bg-primary text-white',
  },
  {
    number: 2,
    title: 'Meet the Teacher',
    description: 'Have a conversation with your child\'s future teacher. Share about your child, ask questions, and build a connection.',
    icon: Heart,
    color: 'bg-secondary text-white',
  },
  {
    number: 3,
    title: 'Complete Registration',
    description: 'Fill out the enrollment form, provide required documents, and choose your preferred program and schedule.',
    icon: FileText,
    color: 'bg-primary text-white',
  },
  {
    number: 4,
    title: 'Welcome Day!',
    description: 'Your child joins the St. Kizito family! We make the first day special with a welcome ceremony and new friends.',
    icon: Calendar,
    color: 'bg-accent text-foreground',
  },
];

export default function EnrollmentSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionVariants}
        >
          <p className="font-accent text-secondary font-semibold text-sm uppercase tracking-widest mb-4">
            How to Enroll
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            Join Our <span className="text-primary">Family</span> in 4 Steps
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-primary/20" />

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="text-center relative"
                >
                  {/* Step number circle */}
                  <div className={`w-16 h-16 rounded-full ${step.color} flex items-center justify-center mx-auto mb-6 relative z-10 shadow-lg`}>
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Step number label */}
                  <div className="absolute top-0 right-1/4 md:right-auto md:left-1/2 md:transform md:-translate-x-1/2 md:-translate-y-2 w-7 h-7 rounded-full bg-foreground text-white text-xs font-bold flex items-center justify-center z-20">
                    {step.number}
                  </div>

                  <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <a
            href="#visit"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-heading font-semibold text-lg rounded-full shadow-lg shadow-primary/25 hover:shadow-xl transition-shadow"
          >
            Schedule a Visit Today
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
