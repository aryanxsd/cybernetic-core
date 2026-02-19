import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface PageTransitionProps {
  children: React.ReactNode;
  locationKey: string;
}

const messages = [
  'DECRYPTING DATA...',
  'ACCESS GRANTED',
  'LOADING SECURE MODULE...',
  'BYPASSING FIREWALL...',
  'ESTABLISHING CONNECTION...',
];

const PageTransition = ({ children, locationKey }: PageTransitionProps) => {
  const [showOverlay, setShowOverlay] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setMessage(messages[Math.floor(Math.random() * messages.length)]);
    setShowOverlay(true);
    const timer = setTimeout(() => setShowOverlay(false), 800);
    return () => clearTimeout(timer);
  }, [locationKey]);

  return (
    <>
      <AnimatePresence mode="wait">
        {showOverlay && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="text-center"
            >
              <div className="font-display text-xl md:text-3xl neon-text-strong tracking-widest animate-pulse-neon">
                {message}
              </div>
              <div className="mt-4 w-48 h-0.5 mx-auto bg-muted overflow-hidden rounded">
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.6 }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={locationKey}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default PageTransition;
