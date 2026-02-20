import { motion } from 'framer-motion';
import { Download, FileText, Briefcase, GraduationCap, Award } from 'lucide-react';

const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Valaxia LLP',
    period: 'Dec 2025 – Present',
    points: [
      'Built and maintained full-stack web applications with focus on performance and scalability.',
      'Developed frontend components and integrated backend APIs for seamless UX.',
      'Collaborated with teams to implement features, fix bugs, and optimize workflows.',
    ],
  },
  {
    role: 'Blockchain Developer',
    company: 'Dehix',
    period: 'July 2025 – Dec 2025',
    points: [
      'Contributing to blockchain infrastructure with emphasis on smart contract security.',
      'Designing and deploying decentralized applications (dApps).',
      'Optimizing on-chain transaction flows and integrating Layer-2 solutions.',
      'Conducting audits and testing for production-deployed contracts.',
    ],
  },
  {
    role: 'Freelance Software & Blockchain Developer',
    company: 'Self-employed',
    period: '2025',
    points: [
      'Built NFT marketplace with cross-chain minting, royalties, and IPFS integration.',
      'Simulated cross-chain protocol vulnerabilities; proposed mitigation strategies.',
    ],
  },
];

const education = [
  { degree: 'B.Tech in Computer Engineering', school: 'Amrita School of Engineering, Bengaluru', year: '2022 – 2026' },
  { degree: 'Class XII (BSEB)', school: 'Akhileshwar High School', year: '2020 – 2021' },
  { degree: 'Class X (CBSE)', school: 'DAV Public School, Bihar', year: '2018 – 2019' },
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
        <div className="flex gap-3">
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 px-4 py-2 text-xs neon-border neon-border-hover bg-background hover:bg-accent/10 transition-all tracking-wider text-foreground"
          >
            <Download size={14} />
            DOWNLOAD CV
          </a>
          <a
            href="/coverletter.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-xs border border-border hover:border-foreground/30 bg-background hover:bg-muted transition-all tracking-wider text-muted-foreground hover:text-foreground"
          >
            <FileText size={14} />
            COVER LETTER
          </a>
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
              className="glass-panel neon-border neon-border-hover rounded-sm p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                <div>
                  <h3 className="text-sm font-bold text-foreground">{exp.role}</h3>
                  <span className="text-xs text-muted-foreground">{exp.company}</span>
                </div>
                <span className="text-xs text-muted-foreground tracking-wider">{exp.period}</span>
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
              className="glass-panel neon-border rounded-sm p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="text-sm text-foreground">{edu.degree}</div>
                <div className="text-xs text-muted-foreground">{edu.school}</div>
              </div>
              <span className="text-xs text-muted-foreground tracking-wider">{edu.year}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Publications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Award size={16} className="text-foreground" />
          <span className="font-display text-sm neon-text tracking-wider">PUBLICATIONS</span>
        </div>
        <div className="glass-panel neon-border rounded-sm p-5 space-y-2">
          <div className="text-xs text-foreground">📄 IEEE — Blockchain E-Voting System</div>
          <div className="text-xs text-foreground">📄 IEEE — Art NFT Marketplace</div>
        </div>
      </motion.div>
    </div>
  );
};

export default Resume;
