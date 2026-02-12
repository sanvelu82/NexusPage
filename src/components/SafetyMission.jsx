import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const SafetyMission = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 120,
      },
    },
  };

  const features = [
    {
      icon: '📅',
      title: 'Event Date',
      description: 'February 28, 2026 - Saturday evening. Mark your calendar for an unforgettable celebration.',
    },
    {
      icon: '⏰',
      title: 'Start Time',
      description: '6:00 PM onwards. The event continues through the evening with exciting activities.',
    },
    {
      icon: '🎟️',
      title: 'Free Entry',
      description: 'Open to all students, parents, and staff. No registration fee required to attend.',
    },
    {
      icon: '🥭',
      title: 'Unlimited Mango',
      description: 'Refreshing mango cooldrinks served throughout the event. Drink as much as you like!',
    },
    {
      icon: '🍊',
      title: 'Unlimited Orange',
      description: 'Fresh orange cooldrinks available all evening. Stay refreshed and energized.',
    },
    {
      icon: '☕',
      title: 'Non-Stop Tea',
      description: 'Hot tea served continuously until the event ends. Perfect for the evening atmosphere.',
    },
  ];

  return (
    <section ref={ref} className="py-24 sm:py-32 px-4 relative overflow-hidden" id="event">
      {/* Purple glow at top */}
      <div className="absolute top-0 left-0 right-0 h-[400px] pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-gradient-to-b from-violet-600/10 via-purple-500/5 to-transparent blur-3xl" />
      </div>

      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Section Header */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-violet-500/20 text-violet-300 text-sm font-medium border border-violet-500/30 mb-8">
            Event Details
          </span>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-6 font-[Outfit] tracking-tight leading-tight">
            <span className="text-white italic">Everything You Need</span>
            <br />
            <span className="text-white italic">for NEXUS '26</span>
          </h2>
          
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Join us for an evening of celebration with complimentary refreshments, entertainment, and community spirit.
          </p>
        </motion.div>

        {/* Feature Cards Grid - exactly like reference */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={containerVariants}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="p-6 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 transition-colors group"
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <div className="text-3xl mb-5">
                {feature.icon}
              </div>
              
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 font-[Outfit]">
                {feature.title}
              </h3>
              
              <p className="text-zinc-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Snacks Card - Full Width */}
        <motion.div
          className="mt-4 p-8 sm:p-10 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 text-center"
          variants={itemVariants}
        >
          <div className="text-4xl mb-4">🍿</div>
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 font-[Outfit]">
            Delicious Snacks Included
          </h3>
          <p className="text-zinc-500 max-w-xl mx-auto">
            Enjoy a variety of tasty snacks throughout the evening. Everything is complimentary for all attendees.
          </p>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-20 text-center"
          variants={itemVariants}
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-violet-500/20 text-violet-300 text-sm font-medium border border-violet-500/30 mb-8">
            For Parents
          </span>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-4 font-[Outfit] italic tracking-tight">
            Stage Participant Parents
          </h2>
          
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-10">
            If your child is performing on stage, please register for the child pickup system. 
            This ensures safe and organized pickup after the event. <span className="text-violet-400">Audience members do not need to register.</span>
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href="https://nexus-event-eight.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-medium rounded-lg transition-all duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Parent Pickup Registration
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7m10 0v10" />
              </svg>
            </motion.a>
            
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent border border-zinc-700 hover:border-zinc-500 text-white font-medium rounded-lg transition-all duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact Us
            </motion.a>
          </div>

          {/* Note */}
          <p className="text-zinc-600 text-sm mt-8 max-w-lg mx-auto">
            Note: This registration is only for parents of students performing on stage, to facilitate safe pickup after the event.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default SafetyMission;
