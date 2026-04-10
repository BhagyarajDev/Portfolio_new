import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

// Official GitHub Logo SVG
const GithubLogo = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

// Official LinkedIn Logo SVG
const LinkedinLogo = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-slate-950 py-12 border-t border-slate-800 text-center text-slate-400 relative overflow-hidden">
      
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[100px] bg-cyan-500/10 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        
        {/* Animated Logo Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3"
        >
          <motion.div 
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="w-10 h-10 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-slate-950 font-black text-lg shadow-[0_0_15px_rgba(6,182,212,0.4)]"
          >
            B
          </motion.div>
          <span className="font-bold text-white text-xl tracking-tight">Bhagyaraj<span className="text-cyan-400">.dev</span></span>
        </motion.div>

        {/* Copyright Text */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-medium"
        >
          © {new Date().getFullYear()} Bhagyaraj. All rights reserved.
        </motion.p>

        {/* Animated Social Links */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex space-x-4"
        >
          {/* Real GitHub Link */}
          <motion.a 
            href="https://github.com/BhagyarajDev" 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ y: -5, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 bg-slate-900 rounded-full border border-slate-800 hover:border-cyan-500 hover:text-white hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-colors"
            title="GitHub Profile"
          >
            <GithubLogo />
          </motion.a>

          {/* Real LinkedIn Link */}
          <motion.a 
            href="https://www.linkedin.com/in/bhagya-raj-65876b168" 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ y: -5, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 bg-slate-900 rounded-full border border-slate-800 hover:border-blue-500 hover:text-[#0A66C2] hover:shadow-[0_0_15px_rgba(10,102,194,0.2)] transition-colors"
            title="LinkedIn Profile"
          >
            <LinkedinLogo />
          </motion.a>

          {/* Mail Link */}
          <motion.a 
            href="mailto:your.email@example.com" 
            whileHover={{ y: -5, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 bg-slate-900 rounded-full border border-slate-800 hover:border-teal-500 hover:text-teal-400 hover:shadow-[0_0_15px_rgba(20,184,166,0.2)] transition-colors"
            title="Email Me"
          >
            <Mail size={20} />
          </motion.a>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;