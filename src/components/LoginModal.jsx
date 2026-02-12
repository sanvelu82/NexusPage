import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';

const LoginModal = ({ isOpen, onClose, type, onLogin }) => {
  const [formData, setFormData] = useState({
    regNo: '',
    dob: '',
    username: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (type === 'parent') {
        if (!formData.regNo || !formData.dob) {
          Swal.fire({
            icon: 'warning',
            title: 'Missing Information',
            text: 'Please enter both Registration Number and Date of Birth',
            background: '#0a0a0f',
            color: '#fff',
            confirmButtonColor: '#ef4444',
          });
          setIsLoading(false);
          return;
        }
        await onLogin('student', { regNo: formData.regNo, dob: formData.dob });
      } else {
        if (!formData.username || !formData.password) {
          Swal.fire({
            icon: 'warning',
            title: 'Missing Credentials',
            text: 'Please enter both Username and Password',
            background: '#0a0a0f',
            color: '#fff',
            confirmButtonColor: '#ef4444',
          });
          setIsLoading(false);
          return;
        }
        await onLogin('staff', { username: formData.username, password: formData.password });
      }
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const modalVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const contentVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 200,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 50,
      transition: { duration: 0.2 },
    },
  };

  const isParent = type === 'parent';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal Content */}
          <motion.div
            className={`relative w-full max-w-md ${isParent ? 'glass-card-red' : 'glass-card'} p-8 sm:p-10`}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Close Button */}
            <motion.button
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              onClick={onClose}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>

            {/* Header */}
            <motion.div
              className="text-center mb-8"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                className={`w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center ${
                  isParent ? 'bg-gradient-to-br from-red-500 to-red-700' : 'bg-gradient-to-br from-gray-600 to-gray-800'
                }`}
                animate={{
                  boxShadow: isParent
                    ? ['0 0 20px rgba(239, 68, 68, 0.3)', '0 0 40px rgba(239, 68, 68, 0.5)', '0 0 20px rgba(239, 68, 68, 0.3)']
                    : ['0 0 20px rgba(255, 255, 255, 0.1)', '0 0 30px rgba(255, 255, 255, 0.15)', '0 0 20px rgba(255, 255, 255, 0.1)'],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {isParent ? (
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ) : (
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )}
              </motion.div>

              <h2 className="text-2xl font-bold text-white font-[Orbitron] mb-2">
                {isParent ? 'Parent Portal' : 'Staff Portal'}
              </h2>
              <p className="text-gray-400 text-sm">
                {isParent 
                  ? 'Enter your credentials to access pickup verification' 
                  : 'Sign in to manage verifications and safety protocols'}
              </p>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {isParent ? (
                <>
                  {/* Registration Number */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Registration Number
                    </label>
                    <motion.div
                      animate={{
                        boxShadow: focusedField === 'regNo' 
                          ? '0 0 20px rgba(239, 68, 68, 0.3)' 
                          : '0 0 0 transparent',
                      }}
                      className="rounded-xl"
                    >
                      <input
                        type="text"
                        name="regNo"
                        value={formData.regNo}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('regNo')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Enter Registration Number"
                        className="input-glass"
                      />
                    </motion.div>
                  </motion.div>

                  {/* Date of Birth */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Date of Birth
                    </label>
                    <motion.div
                      animate={{
                        boxShadow: focusedField === 'dob' 
                          ? '0 0 20px rgba(239, 68, 68, 0.3)' 
                          : '0 0 0 transparent',
                      }}
                      className="rounded-xl"
                    >
                      <input
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('dob')}
                        onBlur={() => setFocusedField(null)}
                        className="input-glass"
                      />
                    </motion.div>
                  </motion.div>
                </>
              ) : (
                <>
                  {/* Username */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Username
                    </label>
                    <motion.div
                      animate={{
                        boxShadow: focusedField === 'username' 
                          ? '0 0 20px rgba(239, 68, 68, 0.3)' 
                          : '0 0 0 transparent',
                      }}
                      className="rounded-xl"
                    >
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('username')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Enter Username"
                        className="input-glass"
                      />
                    </motion.div>
                  </motion.div>

                  {/* Password */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Password
                    </label>
                    <motion.div
                      animate={{
                        boxShadow: focusedField === 'password' 
                          ? '0 0 20px rgba(239, 68, 68, 0.3)' 
                          : '0 0 0 transparent',
                      }}
                      className="rounded-xl"
                    >
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('password')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Enter Password"
                        className="input-glass"
                      />
                    </motion.div>
                  </motion.div>
                </>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                className="w-full btn-primary py-4 text-lg font-semibold rounded-xl relative overflow-hidden"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {isLoading ? (
                  <motion.div
                    className="flex items-center justify-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <motion.div
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    <span>Verifying...</span>
                  </motion.div>
                ) : (
                  <span>Sign In</span>
                )}

                {/* Processing glow effect */}
                {isLoading && (
                  <motion.div
                    className="absolute inset-0 rounded-xl"
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(239, 68, 68, 0.5)',
                        '0 0 40px rgba(239, 68, 68, 0.8)',
                        '0 0 20px rgba(239, 68, 68, 0.5)',
                      ],
                    }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
              </motion.button>
            </form>

            {/* Footer */}
            <motion.p
              className="text-center text-gray-500 text-xs mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              NEXUS '26 - SVV HI-TECH School
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
