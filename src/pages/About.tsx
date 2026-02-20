import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';

const terminalLines = [
  { label: 'Name', value: 'Priyanshu Aryan' },
  { label: 'Location', value: 'Bengaluru, Karnataka' },
  { label: 'Education', value: 'B.Tech Computer Engineering — Amrita School of Engineering (2022-2026)' },
  { label: 'Role', value: 'Full Stack & Blockchain Developer' },
  { label: 'Current', value: 'Full Stack Developer @ Valaxia LLP' },
  { label: 'Previous', value: 'Blockchain Developer @ Dehix (6 months)' },
  { label: 'Focus', value: 'Smart Contracts, DApps, Cross-Chain Security' },
];

const skills = {
  Languages: ['TypeScript', 'JavaScript', 'Python', 'Go', 'Solidity', 'C', 'React'],
  'Frontend Stack': ['Next.js', 'React (Vite)', 'Streamlit'],
  'Backend Stack': ['Node.js', 'Fastify', 'Express'],
  Database: ['MongoDB', 'Mongoose'],
  Security: ['JWT', 'OAuth 2.0', 'AES-256-GCM', 'RSA'],
  Blockchain: ['Ethereum', 'Oracle', 'Hyperledger', 'Chainlink'],
  Architecture: ['TurboRepo', 'PNPM Workspaces', 'Serverless Functions'],
  'Tools & DevOps': ['Git', 'GitHub', 'WSL', 'OpenSSL', 'Vercel', 'Hardhat', 'Truffle', 'Foundry', 'Anvil'],
  Utilities: ['.env', 'In-memory Map', 'CryptoJS', 'Node-FORGE'],
  'AI/ML': ['NLP', 'Transformers', 'Speech/TTS'],
};

const achievements = [
  '🏆 Won E-sangaran Hackathon — 1st Place',
  '📄 Published 3 IEEE Papers',
  '📄 IEEE — Blockchain E-Voting System',
  '📄 IEEE — Art NFT Marketplace',
];

const About = () => {
  return (
    <div className="min-h-screen pt-20 pb-16 px-4 max-w-5xl mx-auto">
      {/* Terminal header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="text-xs text-muted-foreground tracking-widest mb-2">
          {'>'} cat ~/about.md
        </div>
        <h1 className="font-display text-2xl md:text-4xl neon-text-strong tracking-wider">
          ABOUT_ME
        </h1>
      </motion.div>

      {/* Bio Terminal */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-panel neon-border rounded-sm p-6 mb-8 scanline"
      >
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
          <div className="w-3 h-3 rounded-full bg-destructive/80" />
          <div className="w-3 h-3 rounded-full bg-accent" />
          <div className="w-3 h-3 rounded-full bg-primary/60" />
          <span className="text-xs text-muted-foreground ml-2">aryan@portfolio:~</span>
        </div>

        <div className="space-y-2 text-sm">
          {terminalLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="flex flex-col sm:flex-row sm:gap-2"
            >
              <span className="text-muted-foreground whitespace-nowrap">
                {`> ${line.label}:`}
              </span>
              <span className="text-foreground">{line.value}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-border text-sm">
          <TypeAnimation
            sequence={[
              '> I build secure, scalable systems at the intersection of software and blockchain. From smart contract auditing to full-stack web apps — I ship things that actually work.',
              3000,
            ]}
            speed={70}
            className="text-muted-foreground"
            cursor={true}
          />
        </div>
      </motion.div>

      {/* Skills Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-8"
      >
        <div className="text-xs text-muted-foreground tracking-widest mb-4">
          {'>'} ls ~/skills/
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(skills).map(([category, items], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="glass-panel neon-border neon-border-hover rounded-sm p-4"
            >
              <div className="text-xs neon-text font-display tracking-wider mb-3">
                {category.toUpperCase()}
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2 py-1 bg-accent/20 text-foreground rounded-sm border border-border"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="text-xs text-muted-foreground tracking-widest mb-4">
          {'>'} cat ~/achievements.log
        </div>
        <div className="glass-panel neon-border rounded-sm p-6">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              className="text-sm py-2 border-b border-border/50 last:border-0 text-foreground"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default About;
