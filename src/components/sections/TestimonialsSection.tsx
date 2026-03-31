'use client';

import { motion } from 'framer-motion';
import { sectionVariants, staggerContainer, cardVariants } from '@/lib/motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Mrs. Nakamya Florence',
    child: 'Mother of Aisha (Middle Class)',
    quote: 'Since joining St. Kizito, my daughter has become so confident. She comes home singing songs and telling me everything she learned. The teachers truly care about each child.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Mr. Ssemakula Joseph',
    child: 'Father of Brian (Top Class)',
    quote: 'I chose St. Kizito because of the values they teach. Brian is not just learning numbers and letters — he is learning to be kind, respectful, and curious. That is priceless.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ms. Achieng Grace',
    child: 'Mother of Twins — Maya & Milo (Baby Class)',
    quote: 'As a working mother, knowing my twins are safe and happy at St. Kizito gives me peace of mind. The daily updates on WhatsApp are wonderful. I feel connected even when I am at work.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Mr. & Mrs. Ochieng',
    child: 'Parents of Daniel (Top Class)',
    quote: 'Daniel was shy when he started. Now he leads the morning prayers and helps other children. The transformation has been remarkable. We are grateful to the St. Kizito family.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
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
            Parent Testimonials
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            What Our <span className="text-primary">Families</span> Say
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={cardVariants}
              className="rounded-2xl bg-background border border-border p-8 hover:shadow-md transition-shadow"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              <blockquote className="text-foreground/80 leading-relaxed mb-6 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="font-heading font-bold text-primary text-sm">
                    {testimonial.name.split(' ').map((n) => n[0]).join('').slice(-2)}
                  </span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-text-secondary text-xs">{testimonial.child}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
