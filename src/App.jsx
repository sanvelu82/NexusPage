import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';

import ParallaxBackground from './components/ParallaxBackground';
import Hero from './components/Hero';
import SafetyMission from './components/SafetyMission';
import LoginModal from './components/LoginModal';
import { mockStudentLogin, mockStaffLogin } from './services/api';

function App() {
  const [activeModal, setActiveModal] = useState(null);

  const handleCloseModal = () => setActiveModal(null);

  const handleLogin = async (type, credentials) => {
    try {
      let result;
      
      if (type === 'student') {
        result = await mockStudentLogin(credentials);
      } else {
        result = await mockStaffLogin(credentials);
      }

      if (result.success) {
        handleCloseModal();
        
        Swal.fire({
          icon: 'success',
          title: 'Welcome to NEXUS \'26!',
          text: result.message,
          background: '#0a0a0f',
          color: '#fff',
          confirmButtonColor: '#8b5cf6',
          showConfirmButton: true,
          timer: 3000,
          timerProgressBar: true,
          customClass: {
            popup: 'rounded-2xl border border-violet-500/30',
            title: 'text-white font-[Outfit]',
            confirmButton: 'rounded-xl',
          },
        }).then(() => {
          console.log('Login successful:', result.data);
        });
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Authentication Failed',
        text: error.message || 'Please check your credentials and try again.',
        background: '#0a0a0f',
        color: '#fff',
        confirmButtonColor: '#8b5cf6',
        customClass: {
          popup: 'rounded-2xl border border-violet-500/30',
          title: 'text-white font-[Outfit]',
          confirmButton: 'rounded-xl',
        },
      });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-black">
      {/* Animated Parallax Background */}
      <ParallaxBackground />

      {/* Main Content */}
      <motion.main
        className="relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Hero Section */}
        <Hero />

        {/* Event Details Section */}
        <SafetyMission />

        {/* Footer */}
        <motion.footer
          className="py-16 sm:py-20 px-4 text-center relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {/* Divider */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl">
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* School Logo */}
            <motion.img
              src="https://i.ibb.co/qYxNQQPx/Picture2.png"
              alt="SVV Hi-Tech School Logo"
              className="w-20 h-20 mx-auto mb-4 object-contain"
              whileHover={{ scale: 1.05 }}
            />

            <h3 className="text-xl sm:text-2xl font-bold text-white font-[Outfit] tracking-wide">
              SVV HI TECH
            </h3>
            <p className="text-zinc-500 text-sm tracking-widest uppercase mb-2">
              Sri Vinayaga Vidyalaya School
            </p>
            <p className="text-violet-400 font-semibold text-lg font-[Outfit] mb-8">
              NEXUS '26
            </p>
            
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {['About Event', 'Contact Us', 'Privacy Policy'].map((link) => (
                <motion.a
                  key={link}
                  href="#"
                  className="px-5 py-2.5 text-sm text-zinc-400 hover:text-white bg-white/3 border border-white/6 rounded-full transition-colors hover:bg-violet-500/10 hover:border-violet-500/30"
                  whileHover={{ scale: 1.03, y: -2 }}
                >
                  {link}
                </motion.a>
              ))}
            </div>

            <div className="text-zinc-600 text-xs sm:text-sm space-y-1">
              <p>© 2026 SVV HI-TECH School. All rights reserved.</p>
              <p className="text-zinc-700">
                Crafted with care for our community
              </p>
            </div>
          </motion.div>
        </motion.footer>
      </motion.main>

      {/* Login Modals */}
      <AnimatePresence>
        {activeModal && (
          <LoginModal
            isOpen={!!activeModal}
            onClose={handleCloseModal}
            type={activeModal}
            onLogin={handleLogin}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
