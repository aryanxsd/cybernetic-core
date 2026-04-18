import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Unlock, Terminal, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const hackSequence = [
  { text: '> Initializing secure connection...', delay: 0 },
  { text: '> Bypassing firewall [████████░░] 80%', delay: 600 },
  { text: '> Bypassing firewall [██████████] 100%', delay: 1200 },
  { text: '> Decrypting AES-256-GCM payload...', delay: 1800 },
  { text: '> Accessing /classified/coverletter.enc', delay: 2400 },
  { text: '> RSA key verified ✓', delay: 3000 },
  { text: '> Decryption successful ✓', delay: 3600 },
  { text: '> ACCESS GRANTED', delay: 4200 },
];

const coverLetterContent = {
  greeting: 'Dear Hiring Team,',
  paragraphs: [
    `I'm not here to tell you I'm the "best" engineer on paper. I'm applying because I'm the kind of engineer who takes ownership, learns fast, and ships things that actually work — which matters most when you're building real products with real constraints.`,
    `My background sits at the intersection of software engineering and blockchain systems. I've worked on smart contracts, backend services, and full-stack features, but more importantly, I've spent time understanding why systems fail and how to design them better — from cross-chain security flaws and reorg risks to production-grade payment flows and scalable dApps. I'm comfortable moving between frontend, backend, and protocol-level work, depending on where the problem actually is.`,
    `As an early-career engineer, I bring a strong systems mindset, curiosity, and a bias toward execution. I'm used to collaborating closely with teammates, reviewing code, iterating quickly, and taking feedback seriously. Whether it's building interfaces, backend logic, or blockchain infrastructure, I care about clarity, security, and long-term maintainability — not just getting something to run.`,
    `I'm looking for a team where I can contribute meaningfully across the stack, learn from strong engineers, and help build systems that hold up under real usage. If that aligns with what you're building, I'd love to explore how I can add value.`,
  ],
  closing: 'Best regards,',
  name: 'Priyanshu Aryan',
  title: 'Full Stack & Blockchain Developer',
};

const CoverLetter = () => {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [hackComplete, setHackComplete] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [glitchText, setGlitchText] = useState(false);

  const runHackSequence = useCallback(() => {
    hackSequence.forEach((_, i) => {
      setTimeout(() => {
        setVisibleLines(i + 1);
        if (i === hackSequence.length - 1) {
          setTimeout(() => {
            setGlitchText(true);
            setTimeout(() => {
              setGlitchText(false);
              setHackComplete(true);
              setTimeout(() => setShowLetter(true), 500);
            }, 400);
          }, 600);
        }
      }, hackSequence[i].delay);
    });
  }, []);

  useEffect(() => {
    runHackSequence();
  }, [runHackSequence]);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 max-w-4xl mx-auto">
      {/* Back link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6"
      >
        <Link
          to="/resume"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wider"
        >
          <ChevronLeft size={14} />
          BACK TO RESUME
        </Link>
      </motion.div>

      {/* Hack Terminal */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel neon-border rounded-sm overflow-hidden mb-8"
      >
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-background/50">
          <div className="w-3 h-3 rounded-full bg-destructive/80" />
          <div className="w-3 h-3 rounded-full bg-accent" />
          <div className="w-3 h-3 rounded-full bg-primary/60" />
          <div className="flex items-center gap-2 ml-3">
            {hackComplete ? (
              <Unlock size={12} className="text-foreground" />
            ) : (
              <Lock size={12} className="text-destructive animate-pulse" />
            )}
            <span className="text-xs text-muted-foreground font-display tracking-wider">
              {hackComplete ? 'DECRYPTED — coverletter.txt' : 'BREACH_PROTOCOL v3.7'}
            </span>
          </div>
        </div>

        {/* Hack sequence */}
        <div className="p-5 space-y-1.5 scanline">
          {hackSequence.slice(0, visibleLines).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className={`text-xs font-mono ${
                line.text.includes('ACCESS GRANTED')
                  ? 'text-foreground font-bold neon-text'
                  : line.text.includes('✓')
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              } ${glitchText && i === hackSequence.length - 1 ? 'animate-glitch' : ''}`}
            >
              {line.text}
            </motion.div>
          ))}

          {visibleLines > 0 && visibleLines < hackSequence.length && (
            <span className="typing-cursor text-xs text-muted-foreground" />
          )}
        </div>

        {/* Progress bar */}
        {!hackComplete && (
          <div className="px-5 pb-4">
            <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-foreground"
                initial={{ width: '0%' }}
                animate={{ width: `${(visibleLines / hackSequence.length) * 100}%` }}
                transition={{ duration: 0.3 }}
                style={{
                  boxShadow: '0 0 8px hsl(120 100% 55% / 0.6)',
                }}
              />
            </div>
          </div>
        )}
      </motion.div>

      {/* Cover Letter Content */}
      <AnimatePresence>
        {showLetter && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="glass-panel neon-border rounded-sm overflow-hidden"
          >
            {/* Letter header */}
            <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 border-b border-border">
              <Shield size={14} className="text-foreground shrink-0" />
              <span className="font-display text-[11px] sm:text-sm neon-text tracking-wider">
                <span className="hidden sm:inline">CLASSIFIED DOCUMENT — </span>COVER LETTER
              </span>
            </div>

            {/* Stamp */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 1.5, rotate: -15 }}
                animate={{ opacity: 0.12, scale: 1, rotate: -12 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="absolute top-2 right-2 sm:top-4 sm:right-6 font-display text-lg sm:text-2xl md:text-4xl text-foreground tracking-widest pointer-events-none select-none border-2 sm:border-4 border-foreground/20 px-2 py-1 sm:px-4 sm:py-2 rounded-sm"
              >
                DECLASSIFIED
              </motion.div>

              <div className="p-4 sm:p-6 md:p-8 space-y-5">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-sm text-foreground font-bold"
                >
                  {coverLetterContent.greeting}
                </motion.p>

                {coverLetterContent.paragraphs.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.15 }}
                    className="text-xs leading-relaxed text-muted-foreground"
                  >
                    {para}
                  </motion.p>
                ))}

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="pt-4 border-t border-border/50"
                >
                  <p className="text-sm text-muted-foreground">{coverLetterContent.closing}</p>
                  <p className="text-sm text-foreground font-bold mt-1 neon-text">
                    {coverLetterContent.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {coverLetterContent.title}
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 sm:px-6 py-3 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Terminal size={12} className="text-muted-foreground shrink-0" />
                <span className="text-[10px] text-muted-foreground tracking-wider truncate">
                  DOC ID: PA-CL-2026-CLASSIFIED
                </span>
              </div>
              <a
                href="/coverletter.pdf"
                download="coverletter.pdf"
                className="text-[10px] text-muted-foreground hover:text-foreground transition-colors tracking-wider neon-border-hover px-3 py-1 border border-border rounded-sm self-stretch sm:self-auto text-center"
              >
                ↓ EXPORT RAW
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CoverLetter;
