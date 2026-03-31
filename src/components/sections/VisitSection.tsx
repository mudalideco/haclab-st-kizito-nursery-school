'use client';

import { motion } from 'framer-motion';
import { sectionVariants } from '@/lib/motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function VisitSection() {
  return (
    <section id="visit" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionVariants}
        >
          <p className="font-accent text-secondary font-semibold text-sm uppercase tracking-widest mb-4">
            Visit Us
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            Come See <span className="text-primary">Our School</span> in Person
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto text-lg">
            The best way to know if St. Kizito is right for your child is to 
            visit us. We would love to show you around.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">Location</h3>
                  <p className="text-text-secondary">St. Kizito Nursery School, Namugongo, Kampala, Uganda</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">Phone</h3>
                  <a href="tel:+256701417192" className="text-text-secondary hover:text-primary transition-colors">
                    +256 701 417192
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">Email</h3>
                  <a href="mailto:admin@st.kizitonurseryschool.edu.ug" className="text-text-secondary hover:text-primary transition-colors">
                    admin@st.kizitonurseryschool.edu.ug
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">School Hours</h3>
                  <p className="text-text-secondary">Monday – Friday: 7:30 AM – 4:00 PM</p>
                  <p className="text-text-secondary text-sm">Extended care available until 5:00 PM</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <motion.a
              href="tel:+256701417192"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white font-heading font-semibold text-lg rounded-full shadow-lg shadow-primary/25"
              whileHover={{ scale: 1.05, transition: { type: 'spring', stiffness: 400, damping: 10 } }}
              whileTap={{ scale: 0.98 }}
            >
              <Phone className="w-5 h-5" />
              Call to Schedule a Visit
            </motion.a>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            className="rounded-2xl overflow-hidden border border-border h-[400px] lg:h-[500px] relative bg-muted"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.28!2d32.6178!3d0.3136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMTgnNDkuMCJOIDMywrAzNycwNC4xIkU!5e0!3m2!1sen!2sug!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="St. Kizito Nursery School Location - Namugongo, Kampala"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
