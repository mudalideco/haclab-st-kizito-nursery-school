'use client';

import { motion } from 'framer-motion';
import { sectionVariants, staggerContainer, cardVariants } from '@/lib/motion';

const teachers = [
  {
    id: 1,
    name: 'Ms. Sarah N.',
    role: 'Lead Teacher — Baby Class',
    qualification: 'Diploma in Early Childhood Education',
    funFact: 'Can make any child laugh with her animal sounds! 🐘',
    initials: 'SN',
    color: 'bg-primary/20 text-primary',
  },
  {
    id: 2,
    name: 'Mr. David K.',
    role: 'Lead Teacher — Middle Class',
    qualification: 'Bachelor of Education (Early Years)',
    funFact: 'Builds the best block towers with the children 🏗️',
    initials: 'DK',
    color: 'bg-secondary/20 text-secondary',
  },
  {
    id: 3,
    name: 'Ms. Grace A.',
    role: 'Lead Teacher — Top Class',
    qualification: 'Diploma in Primary Education',
    funFact: 'Knows every children\'s song in three languages! 🎵',
    initials: 'GA',
    color: 'bg-accent/30 text-foreground',
  },
  {
    id: 4,
    name: 'Mrs. Rose M.',
    role: 'Teaching Assistant & Caregiver',
    qualification: 'Certificate in Childcare',
    funFact: 'Makes the most delicious snacks for snack time 🍪',
    initials: 'RM',
    color: 'bg-primary/20 text-primary',
  },
];

export default function TeachersSection() {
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
            Meet Our Teachers
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            The People Who{' '}
            <span className="text-primary">Care</span> Most
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto text-lg">
            Qualified, experienced, and genuinely passionate about early childhood. 
            These are the people your child will love and trust.
          </p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {teachers.map((teacher) => (
            <motion.div
              key={teacher.id}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 400, damping: 10 } }}
              className="rounded-2xl bg-surface border border-border p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className={`w-20 h-20 rounded-full ${teacher.color} flex items-center justify-center mx-auto mb-4 font-heading font-bold text-2xl`}>
                {teacher.initials}
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-1">
                {teacher.name}
              </h3>
              <p className="text-primary font-accent text-sm font-medium mb-2">
                {teacher.role}
              </p>
              <p className="text-text-secondary text-xs mb-4">
                {teacher.qualification}
              </p>
              <div className="bg-muted rounded-xl p-3">
                <p className="text-sm text-foreground/80 italic">{teacher.funFact}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
