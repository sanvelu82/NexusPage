import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const ActionHub = ({ onOpenParentPortal, onOpenStaffPortal }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 100,
      },
    },
  };

  return (
    <section ref={ref} className="py-24 sm:py-32 px-4 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/8 rounded-full blur-[150px]" />
      </div>

      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <motion.span
            className="badge-new mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="w-2 h-2 rounded-full bg-violet-500 mr-2 animate-pulse" />
            Access Portal
          </motion.span>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-5 font-[Outfit] tracking-tight">
            <span className="text-white">Choose Your</span>{' '}
            <span className="gradient-text">Portal</span>
          </h2>
          
          <p className="text-lg text-zinc-400 max-w-xl mx-auto">
            Access your designated portal for a seamless NEXUS '26 experience
          </p>
        </motion.div>

        {/* Portal Cards */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {/* Parent Portal Card */}
          <motion.div
            className="glass-card-purple p-8 sm:p-10 cursor-pointer group relative overflow-hidden"
            variants={cardVariants}
            whileHover={{
              scale: 1.02,
              y: -8,
            }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenParentPortal}
          >
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
              }}
            />

            {/* Shimmer effect */}
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              {/* Icon */}
              <motion.div
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mb-6 shadow-lg shadow-violet-500/25 group-hover:shadow-violet-500/40 transition-shadow"
                whileHover={{ scale: 1.05, rotate: 5 }}
              >
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </motion.div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 font-[Outfit] group-hover:text-violet-300 transition-colors">
                Parent Portal
              </h3>

              {/* Description */}
              <p className="text-zinc-400 mb-6 leading-relaxed text-sm sm:text-base">
                Access pickup verification, view event schedule, and manage your child's participation.
              </p>

              {/* Login hint */}
              <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-500">
                <span className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/8">
                  Reg No
                </span>
                <span className="text-zinc-600">+</span>
                <span className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/8">
                  Date of Birth
                </span>
              </div>

              {/* CTA Arrow */}
              <motion.div
                className="absolute bottom-8 right-8 w-11 h-11 rounded-full bg-violet-500/15 flex items-center justify-center group-hover:bg-violet-500/30 transition-colors"
                whileHover={{ scale: 1.15 }}
              >
                <motion.svg
                  className="w-5 h-5 text-violet-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </motion.div>
            </div>
          </motion.div>

          {/* Staff Portal Card */}
          <motion.div
            className="glass-card-purple p-8 sm:p-10 cursor-pointer group relative overflow-hidden"
            variants={cardVariants}
            whileHover={{
              scale: 1.02,
              y: -8,
            }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenStaffPortal}
          >
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
              }}
            />

            {/* Shimmer effect */}
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              {/* Icon */}
              <motion.div
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-zinc-600 to-zinc-700 flex items-center justify-center mb-6 shadow-lg shadow-zinc-900/30 group-hover:from-violet-500 group-hover:to-purple-600 group-hover:shadow-violet-500/25 transition-all duration-300"
                whileHover={{ scale: 1.05, rotate: -5 }}
              >
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </motion.div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 font-[Outfit] group-hover:text-violet-300 transition-colors">
                Staff Portal
              </h3>

              {/* Description */}
              <p className="text-zinc-400 mb-6 leading-relaxed text-sm sm:text-base">
                Manage verifications, coordinate pickups, and ensure excellence in safety protocols.
              </p>

              {/* Login hint */}
              <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-500">
                <span className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/8">
                  Username
                </span>
                <span className="text-zinc-600">+</span>
                <span className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/8">
                  Password
                </span>
              </div>

              {/* CTA Arrow */}
              <motion.div
                className="absolute bottom-8 right-8 w-11 h-11 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-violet-500/25 transition-colors"
                whileHover={{ scale: 1.15 }}
              >
                <motion.svg
                  className="w-5 h-5 text-zinc-400 group-hover:text-violet-400 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom note */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <p className="text-zinc-600 text-sm">
            Secure access for authorized personnel only
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ActionHub;
