import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { path: '/', label: 'HOME', cmd: '~/' },
  { path: '/about', label: 'ABOUT', cmd: '~/about' },
  { path: '/projects', label: 'PROJECTS', cmd: '~/projects' },
  { path: '/resume', label: 'RESUME', cmd: '~/resume' },
  { path: '/contact', label: 'CONTACT', cmd: '~/contact' },
];

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 glass-panel border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <Link to="/" className="font-display text-sm neon-text tracking-wider">
            {'>'} ARYAN_SYS
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-1.5 text-xs tracking-wider transition-all duration-300 rounded-sm ${
                  location.pathname === item.path
                    ? 'neon-text bg-accent/20'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <span className="text-muted-foreground mr-1">{item.cmd}</span>
              </Link>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground p-1"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass-panel border-t border-border"
        >
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 text-xs tracking-wider border-b border-border/50 ${
                location.pathname === item.path
                  ? 'neon-text bg-accent/10'
                  : 'text-muted-foreground'
              }`}
            >
              {item.cmd}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
