import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date('2026-02-28T18:00:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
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

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <motion.div
        className="text-center max-w-4xl mx-auto relative z-10 pt-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* School Logo */}
        <motion.div variants={itemVariants} className="mb-6">
          <motion.img
            src="https://i.ibb.co/qYxNQQPx/Picture2.png"
            alt="SVV Hi-Tech School Logo"
            className="w-24 h-24 sm:w-28 sm:h-28 mx-auto object-contain"
            whileHover={{ scale: 1.05 }}
          />
        </motion.div>

        {/* School Name */}
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-[Outfit] tracking-wide">
            SVV HI TECH
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-zinc-400 tracking-widest uppercase mt-2">
            Sri Vinayaga Vidyalaya School
          </p>
        </motion.div>

        {/* Presents Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-violet-500/20 text-violet-300 text-sm font-medium border border-violet-500/30">
            Presents
          </span>
        </motion.div>

        {/* Main Heading - Large italic style like reference */}
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold mb-6 leading-[1.1] tracking-tight"
          variants={itemVariants}
        >
          <span className="text-white italic font-[Outfit]">NEXUS '26</span>
          <br />
          <span className="text-white italic font-[Outfit]">Annual Celebration.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          variants={itemVariants}
        >
          An evening of excellence, innovation, and unforgettable moments. All are welcome!
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-16"
          variants={itemVariants}
        >
          {/* Primary Button - Parent Pickup Registration */}
          <motion.a
            href="https://nexus-event-eight.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-medium rounded-lg transition-all duration-200 shadow-lg shadow-violet-600/25"
            whileHover={{ scale: 1.02, boxShadow: '0 10px 40px rgba(139, 92, 246, 0.35)' }}
            whileTap={{ scale: 0.98 }}
          >
            Parent Pickup Registration
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7m10 0v10" />
            </svg>
          </motion.a>

          {/* Secondary Button - outlined */}
          <motion.a
            href="#event"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent border border-zinc-700 hover:border-zinc-500 text-white font-medium rounded-lg transition-all duration-200"
            whileHover={{ scale: 1.02, borderColor: 'rgba(139, 92, 246, 0.5)' }}
            whileTap={{ scale: 0.98 }}
          >
            View Details
          </motion.a>
        </motion.div>

        {/* Countdown - minimal style */}
        <motion.div
          className="flex justify-center items-center gap-6 sm:gap-10 mb-12"
          variants={itemVariants}
        >
          {[
            { value: timeLeft.days, label: 'Days' },
            { value: timeLeft.hours, label: 'Hours' },
            { value: timeLeft.minutes, label: 'Minutes' },
            { value: timeLeft.seconds, label: 'Seconds' },
          ].map((item, index) => (
            <div key={item.label} className="text-center">
              <motion.span
                className="block text-3xl sm:text-4xl md:text-5xl font-bold text-white font-[Outfit] tabular-nums"
                animate={{ opacity: [1, 0.7, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: index * 0.1 }}
              >
                {String(item.value).padStart(2, '0')}
              </motion.span>
              <span className="text-xs sm:text-sm text-zinc-500 uppercase tracking-wider mt-1">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Event Info - minimal badges */}
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          variants={itemVariants}
        >
          {[
            { text: 'February 28, 2026', icon: '📅' },
            { text: '6:00 PM Onwards', icon: '⏰' },
            { text: 'Free Entry', icon: '🎟️' },
          ].map((item) => (
            <span
              key={item.text}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm bg-white/5 border border-white/10 rounded-full text-zinc-300"
            >
              <span>{item.icon}</span>
              {item.text}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ 
          opacity: { delay: 1.5, duration: 0.5 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] text-zinc-600 uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-5 h-8 border border-zinc-700 rounded-full flex justify-center pt-2">
            <motion.div
              className="w-1 h-2 bg-violet-500/70 rounded-full"
              animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
