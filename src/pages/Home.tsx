import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { TypeAnimation } from 'react-type-animation';

const Home = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<'boot' | 'ready'>('boot');

  useEffect(() => {
    const timer = setTimeout(() => setPhase('ready'), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-full h-px bg-primary/20 animate-scan" />
      </div>

      <div className="text-center z-10 px-4">
        <AnimatePresence mode="wait">
          {phase === 'boot' ? (
            <motion.div
              key="boot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="text-xs text-muted-foreground tracking-widest mb-8">
                [SYSTEM v4.2.1] — SECURE BOOT SEQUENCE
              </div>
              <div className="text-sm md:text-base">
                <TypeAnimation
                  sequence={[
                    '> Initializing Portfolio...',
                    800,
                    '> Accessing Secure System...',
                    800,
                    '> Decrypting Identity...',
                    800,
                    '> Access Granted.',
                    500,
                  ]}
                  wrapper="span"
                  speed={60}
                  className="neon-text"
                  cursor={true}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="ready"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xs text-muted-foreground tracking-[0.3em]"
              >
                FULL STACK & BLOCKCHAIN DEVELOPER
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="font-display text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider text-foreground break-words"
                style={{ textShadow: '0 0 10px hsl(120 100% 55% / 0.3), 0 0 30px hsl(120 100% 55% / 0.1)' }}
              >
                PRIYANSHU
                <br />
                <span className="text-muted-foreground" style={{ textShadow: 'none' }}>ARYAN</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-xs md:text-sm text-muted-foreground max-w-md mx-auto tracking-wider"
              >
                Building secure, scalable systems at the intersection of software engineering and blockchain.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
              >
                <button
                  onClick={() => navigate('/about')}
                  className="group relative px-8 py-3 font-display text-sm tracking-[0.2em] neon-border neon-border-hover bg-background transition-all duration-500 hover:bg-accent/10"
                >
                  <span className="relative z-10 text-foreground group-hover:neon-text transition-all duration-300">
                    ENTER SYSTEM
                  </span>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      boxShadow: '0 0 30px hsl(120 100% 55% / 0.2), inset 0 0 30px hsl(120 100% 55% / 0.05)',
                    }}
                  />
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6 }}
                className="flex flex-wrap justify-center gap-3 sm:gap-6 pt-4"
              >
                <a
                  href="https://github.com/aryanxsd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors text-xs tracking-wider"
                >
                  [GITHUB]
                </a>
                <a
                  href="https://www.linkedin.com/in/priyanshuaaryan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors text-xs tracking-wider"
                >
                  [LINKEDIN]
                </a>
                <a
                  href="https://wa.me/919934705658"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors text-xs tracking-wider"
                >
                  [WHATSAPP]
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Home;
