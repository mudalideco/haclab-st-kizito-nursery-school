'use client';

import { motion } from 'framer-motion';
import { sectionVariants, staggerContainer, cardVariants } from '@/lib/motion';
import Image from 'next/image';

const facilities = [
  {
    id: 'classroom',
    name: 'Bright Classrooms',
    description: 'Spacious, well-ventilated rooms with colorful learning materials at child height',
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&h=600&fit=crop',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'playground',
    name: 'Adventure Playground',
    description: 'Safe outdoor play area with swings, slides, and climbing structures',
    image: 'https://images.unsplash.com/photo-1564429238961-bf8b83c3c690?w=600&h=400&fit=crop',
    span: 'md:col-span-1',
  },
  {
    id: 'dining',
    name: 'Dining Hall',
    description: 'Clean, cheerful space for nutritious meals and learning table manners',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop',
    span: 'md:col-span-1',
  },
  {
    id: 'nap',
    name: 'Rest Area',
    description: 'Quiet, cozy nap space with individual mats and soft lighting',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=400&fit=crop',
    span: 'md:col-span-1',
  },
  {
    id: 'garden',
    name: 'School Garden',
    description: 'Children learn to grow plants and connect with nature',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop',
    span: 'md:col-span-1',
  },
];

export default function FacilitiesSection() {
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
            Our Facilities
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            A Place Designed for{' '}
            <span className="text-primary">Little Explorers</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {facilities.map((facility) => (
            <motion.div
              key={facility.id}
              variants={cardVariants}
              className={`relative rounded-2xl overflow-hidden group ${facility.span}`}
            >
              <div className="relative h-64 md:h-full min-h-[240px]">
                <Image
                  src={facility.image}
                  alt={`St. Kizito Nursery School - ${facility.name}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-heading text-xl font-semibold text-white mb-1">
                    {facility.name}
                  </h3>
                  <p className="text-white/80 text-sm">{facility.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
