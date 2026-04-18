import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { playGlitch, playConfirm } from '@/lib/sfx';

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
  const [isFirstMount, setIsFirstMount] = useState(true);

  useEffect(() => {
    if (isFirstMount) {
      setIsFirstMount(false);
      return;
    }
    setMessage(messages[Math.floor(Math.random() * messages.length)]);
    setShowOverlay(true);
    playGlitch();
    const confirmTimer = setTimeout(() => playConfirm(), 500);
    const timer = setTimeout(() => setShowOverlay(false), 600);
    return () => {
      clearTimeout(timer);
      clearTimeout(confirmTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locationKey]);

  return (
    <>
      {/* Overlay flash */}
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm pointer-events-none"
          >
            {/* Scanline sweep */}
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: '100%' }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="absolute left-0 right-0 h-24 bg-gradient-to-b from-transparent via-primary/20 to-transparent"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.25 }}
              className="text-center px-4"
            >
              <div className="font-display text-base sm:text-xl md:text-3xl neon-text-strong tracking-widest animate-pulse-neon">
                {message}
              </div>
              <div className="mt-4 w-40 sm:w-48 h-0.5 mx-auto bg-muted overflow-hidden rounded">
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page content transition */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={locationKey}
          initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
            delay: showOverlay ? 0.2 : 0,
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default PageTransition;
