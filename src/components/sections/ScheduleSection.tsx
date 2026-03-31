'use client';

import { motion } from 'framer-motion';
import { sectionVariants } from '@/lib/motion';

const schedule = [
  { time: '7:30 AM', activity: 'Arrival & Free Play', icon: '🌅', description: 'Children arrive, settle in, and explore learning corners' },
  { time: '8:30 AM', activity: 'Morning Circle', icon: '🙏', description: 'Prayer, songs, greetings, and daily theme introduction' },
  { time: '9:00 AM', activity: 'Learning Time', icon: '📖', description: 'Structured activities: literacy, numeracy, and creative arts' },
  { time: '10:30 AM', activity: 'Snack Break', icon: '🍎', description: 'Healthy snack time with handwashing and social skills' },
  { time: '11:00 AM', activity: 'Outdoor Play', icon: '🏃', description: 'Playground time, games, and physical development activities' },
  { time: '12:00 PM', activity: 'Lunch Time', icon: '🍽️', description: 'Nutritious lunch with table manners and gratitude' },
  { time: '12:45 PM', activity: 'Rest & Quiet Time', icon: '😴', description: 'Nap time for younger ones, quiet reading for older children' },
  { time: '2:00 PM', activity: 'Creative Activities', icon: '🎨', description: 'Art, music, drama, and hands-on project work' },
  { time: '3:00 PM', activity: 'Story Time & Wrap-Up', icon: '📚', description: 'Group stories, review of the day, and preparation for pickup' },
  { time: '3:30 PM', activity: 'Pickup & Goodbye', icon: '👋', description: 'Parents arrive, teachers share the day\'s highlights' },
];

export default function ScheduleSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionVariants}
        >
          <p className="font-accent text-secondary font-semibold text-sm uppercase tracking-widest mb-4">
            Daily Routine
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
            A Day at{' '}
            <span className="text-primary">St. Kizito</span>
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto text-lg">
            Every day is thoughtfully structured to balance learning, play, rest, 
            and social development.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 transform md:-translate-x-px" />

          <div className="space-y-8">
            {schedule.map((item, index) => (
              <motion.div
                key={item.time}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background transform -translate-x-1/2 z-10 mt-6" />

                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="bg-surface rounded-2xl border border-border p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-2 md:mb-2">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <span className="font-accent text-primary font-semibold text-sm">{item.time}</span>
                        <h3 className="font-heading text-lg font-semibold text-foreground">{item.activity}</h3>
                      </div>
                    </div>
                    <p className="text-text-secondary text-sm">{item.description}</p>
                  </div>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
