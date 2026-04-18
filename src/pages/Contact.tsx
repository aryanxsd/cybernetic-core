import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Github, Linkedin, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';

const contactLinks = [
  {
    icon: Mail,
    label: 'EMAIL',
    value: 'aryan602591@gmail.com',
    href: 'mailto:aryan602591@gmail.com',
  },
  {
    icon: Phone,
    label: 'PHONE',
    value: '+91 9934705658',
    href: 'tel:+919934705658',
  },
  {
    icon: MapPin,
    label: 'LOCATION',
    value: 'Bengaluru, Karnataka',
    href: '#',
  },
  {
    icon: Github,
    label: 'GITHUB',
    value: 'github.com/aryanxsd',
    href: 'https://github.com/aryanxsd',
  },
  {
    icon: Linkedin,
    label: 'LINKEDIN',
    value: 'linkedin.com/in/priyanshuaaryan',
    href: 'https://www.linkedin.com/in/priyanshuaaryan/',
  },
  {
    icon: MessageCircle,
    label: 'WHATSAPP',
    value: 'Chat on WhatsApp',
    href: 'https://wa.me/919934705658',
  },
];

const Contact = () => {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="text-xs text-muted-foreground tracking-widest mb-2">
          {'>'} ssh aryan@contact --connect
        </div>
        <h1 className="font-display text-2xl md:text-4xl neon-text-strong tracking-wider">
          CONTACT
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Links */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          {contactLinks.map((link, i) => (
            <motion.a
              key={i}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="flex items-center gap-3 sm:gap-4 glass-panel neon-border neon-border-hover rounded-sm p-3 sm:p-4 group cursor-pointer"
            >
              <link.icon size={18} className="text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-[10px] sm:text-xs text-muted-foreground tracking-wider">{link.label}</div>
                <div className="text-xs sm:text-sm text-foreground group-hover:neon-text transition-all truncate">{link.value}</div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Quick Message Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-panel neon-border rounded-sm p-4 sm:p-6"
        >
          <div className="flex items-center gap-2 mb-6 pb-3 border-b border-border">
            <div className="w-3 h-3 rounded-full bg-destructive/80" />
            <div className="w-3 h-3 rounded-full bg-accent" />
            <div className="w-3 h-3 rounded-full bg-primary/60" />
            <span className="text-xs text-muted-foreground ml-2">new_message.sh</span>
          </div>

          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="font-display text-lg neon-text-strong tracking-wider mb-2">
                MESSAGE SENT
              </div>
              <p className="text-xs text-muted-foreground">
                Connection established. Response incoming...
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="text-xs text-muted-foreground tracking-wider block mb-1">
                  {'>'} IDENTIFIER
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full bg-background border border-border rounded-sm px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground tracking-wider block mb-1">
                  {'>'} EMAIL_ADDR
                </label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="w-full bg-background border border-border rounded-sm px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground tracking-wider block mb-1">
                  {'>'} PAYLOAD
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Your message..."
                  className="w-full bg-background border border-border rounded-sm px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-display tracking-wider neon-border neon-border-hover bg-background hover:bg-accent/10 text-foreground transition-all"
              >
                <Send size={14} />
                TRANSMIT
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
