import { motion } from 'framer-motion';
import { Download, FileText, Briefcase, GraduationCap, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const experience = [
  {
    role: 'Full Stack Developer (Intern)',
    company: 'Valaxia LLP, Bengaluru',
    period: 'Dec 2025 – Present',
    points: [
      'Architected and built an AI-powered athlete discovery platform using React, Next.js, Node.js, and PostgreSQL — ensuring scalable service design and structured data flow.',
      'Designed RESTful API contracts and database schema for reliable frontend-backend communication and data consistency across user workflows.',
      'Implemented authentication and API validation using middleware patterns in Node.js, preventing invalid states and ensuring secure access control.',
      'Optimized backend performance and deployed via Docker + Vercel with CI/CD pipelines, improving latency and production stability.',
    ],
  },
  {
    role: 'Blockchain Developer (Intern)',
    company: 'Dehix',
    period: 'Aug 2025 – Dec 2025',
    points: [
      'Developed Ethereum smart contracts using Solidity, Hardhat, and Foundry — focused on deterministic execution and secure on-chain logic.',
      'Integrated Chainlink Oracle services for reliable off-chain data ingestion into smart contracts.',
      'Performed gas optimization and contract testing to reduce transaction costs and improve execution efficiency.',
      'Worked on protocol-level debugging and system behavior analysis, identifying edge cases in decentralized workflows.',
    ],
  },
];

const education = [
  {
    degree: 'B.Tech in Electronics and Computer Engineering (CS)',
    school: 'Amrita Vishwa Vidyapeetham',
    year: '2022 – 2026',
  },
];

const Resume = () => {
  return (
    <div className="min-h-screen pt-20 pb-16 px-4 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
      >
        <div>
          <div className="text-xs text-muted-foreground tracking-widest mb-2">
            {'>'} open ~/resume/priyanshu_aryan.pdf
          </div>
          <h1 className="font-display text-2xl md:text-4xl neon-text-strong tracking-wider">
            RESUME
          </h1>
        </div>
        <div className="flex flex-col xs:flex-row sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
          <a
            href="/resume.pdf"
            download
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs neon-border neon-border-hover bg-background hover:bg-accent/10 transition-all tracking-wider text-foreground"
          >
            <Download size={14} />
            DOWNLOAD CV
          </a>
          <Link
            to="/coverletter"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs border border-border hover:border-foreground/30 bg-background hover:bg-muted transition-all tracking-wider text-muted-foreground hover:text-foreground"
          >
            <FileText size={14} />
            COVER LETTER
          </Link>
        </div>
      </motion.div>

      {/* Experience */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-10"
      >
        <div className="flex items-center gap-2 mb-4">
          <Briefcase size={16} className="text-foreground" />
          <span className="font-display text-sm neon-text tracking-wider">EXPERIENCE</span>
        </div>

        <div className="space-y-4">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="glass-panel neon-border neon-border-hover rounded-sm p-4 sm:p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                <div>
                  <h3 className="text-sm font-bold text-foreground">{exp.role}</h3>
                  <span className="text-xs text-muted-foreground">{exp.company}</span>
                </div>
                <span className="text-[11px] sm:text-xs text-muted-foreground tracking-wider">{exp.period}</span>
              </div>
              <ul className="space-y-1.5">
                {exp.points.map((point, j) => (
                  <li key={j} className="text-xs text-muted-foreground flex gap-2">
                    <span className="text-foreground mt-0.5">›</span>
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Education */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-10"
      >
        <div className="flex items-center gap-2 mb-4">
          <GraduationCap size={16} className="text-foreground" />
          <span className="font-display text-sm neon-text tracking-wider">EDUCATION</span>
        </div>

        <div className="space-y-3">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="glass-panel neon-border rounded-sm p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
            >
              <div>
                <div className="text-sm text-foreground">{edu.degree}</div>
                <div className="text-xs text-muted-foreground">{edu.school}</div>
              </div>
              <span className="text-[11px] sm:text-xs text-muted-foreground tracking-wider">{edu.year}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Publications & Patents */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Award size={16} className="text-foreground" />
          <span className="font-display text-sm neon-text tracking-wider">PUBLICATIONS & PATENTS</span>
        </div>
        <div className="glass-panel neon-border rounded-sm p-5 space-y-2">
          <div className="text-xs text-foreground">📄 IEEE — Blockchain-Based Secure E-Voting</div>
          <div className="text-xs text-foreground">📄 IEEE — Sanskrit Mispronunciation Detection</div>
          <div className="text-xs text-foreground">🔒 Research Patent — Secure Network Framework Using ML for Intrusion Prevention</div>
        </div>
      </motion.div>
    </div>
  );
};

export default Resume;
