import { motion } from 'framer-motion';
import { ExternalLink, Github, Star, GitFork } from 'lucide-react';
import { useEffect, useState } from 'react';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
}

// Featured projects from the resume — shown first, always visible
const featuredProjects = [
  {
    id: 'sanskrit-ai',
    name: 'SanskritAI',
    tagline: 'AI-Based Pronunciation Training',
    year: '2026',
    description:
      'End-to-end pronunciation training platform with real-time feedback. Phoneme-level error detection using XLS-R + GOP scoring — ROC-AUC 0.94 across 1500+ samples.',
    stack: ['React', 'Node.js', 'FastAPI', 'XLS-R'],
    repo: 'https://github.com/aryanxsd',
  },
  {
    id: 'phantom-read',
    name: 'Phantom-Read Bridge Attack',
    tagline: 'Cross-Chain Vulnerability Simulation',
    year: '2025',
    description:
      'Multi-node cross-chain simulation using Anvil + Ethereum testnets. Modeled forked/canonical chain states and analyzed relayer behavior under eventual consistency to expose invalid state transitions.',
    stack: ['Solidity', 'Anvil', 'Ethers.js', 'Node.js'],
    repo: 'https://github.com/aryanxsd',
  },
  {
    id: 'evoting',
    name: 'Blockchain E-Voting System',
    tagline: 'Tamper-Proof Decentralized Voting',
    year: '2024',
    description:
      'Decentralized voting on Ethereum with on-chain state integrity. Voter authentication and deterministic tallying via Web3.js. Simulated 1000+ tx, optimized to ~387,957 gas/vote.',
    stack: ['Solidity', 'Web3.js', 'Ganache', 'Ethereum'],
    repo: 'https://github.com/aryanxsd',
  },
];

const Projects = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  const allowedRepos = [
    'secure-student-system',
    'Secure_System_Monitor',
    'secure-transactions-mini-app',
    'spur-ai-chat',
    'settlx-bot',
    'invoice-qc-service-priyanshu',
    'hive',
  ];

  useEffect(() => {
    Promise.all(
      allowedRepos.map((name) =>
        fetch(`https://api.github.com/repos/aryanxsd/${name}`)
          .then((res) => (res.ok ? res.json() : null))
          .catch(() => null)
      )
    ).then((results) => {
      setRepos(results.filter(Boolean) as GitHubRepo[]);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="text-xs text-muted-foreground tracking-widest mb-2">
          {'>'} ls ~/projects/ --format=detailed
        </div>
        <h1 className="font-display text-2xl md:text-4xl neon-text-strong tracking-wider">
          PROJECTS
        </h1>
        <p className="text-xs text-muted-foreground mt-2">
          Featured work + live GitHub repositories
        </p>
      </motion.div>

      {/* Featured projects from resume */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-10"
      >
        <div className="text-xs text-muted-foreground tracking-widest mb-4">
          {'>'} cat ~/projects/featured.md
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {featuredProjects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="glass-panel neon-border neon-border-hover rounded-sm p-4 sm:p-5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display text-xs tracking-wider text-foreground group-hover:neon-text transition-all">
                    {p.name.toUpperCase()}
                  </h3>
                  <span className="text-[10px] text-muted-foreground tracking-wider">
                    {p.year}
                  </span>
                </div>
                <div className="text-[11px] neon-text mb-3 tracking-wide">
                  {p.tagline}
                </div>
                <p className="text-xs text-muted-foreground mb-4 line-clamp-4">
                  {p.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="text-[10px] px-1.5 py-0.5 bg-accent/20 text-foreground rounded-sm border border-border"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github size={12} /> view on github
              </a>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* GitHub repos */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="text-xs text-muted-foreground tracking-widest mb-4">
          {'>'} curl github.com/aryanxsd/repos
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="glass-panel neon-border rounded-sm p-6 animate-pulse h-48" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {repos.map((repo, i) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="glass-panel neon-border neon-border-hover rounded-sm p-4 sm:p-5 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-display text-xs tracking-wider text-foreground group-hover:neon-text transition-all">
                      {repo.name.toUpperCase().replace(/-/g, '_')}
                    </h3>
                    <div className="flex gap-2">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Github size={14} />
                      </a>
                      {repo.homepage && (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4 line-clamp-3">
                    {repo.description || 'No description available.'}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  {repo.language && (
                    <span className="text-xs px-2 py-0.5 bg-accent/20 text-foreground rounded-sm border border-border">
                      {repo.language}
                    </span>
                  )}
                  <div className="flex gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star size={10} /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={10} /> {repo.forks_count}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Projects;
