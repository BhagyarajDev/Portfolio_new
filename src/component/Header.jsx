import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Code2, Database, Layout } from 'lucide-react';

// Animation variants for staggered loading
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 100, damping: 10 } 
  },
};

const floatingVariants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

const Header = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
      
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none z-0" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl relative z-10"
      >
        {/* Animated Avatar / Logo */}
        <motion.div 
          variants={itemVariants}
          className="w-24 h-24 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full mx-auto mb-8 shadow-[0_0_40px_rgba(6,182,212,0.4)] flex items-center justify-center text-4xl font-black text-slate-900"
        >
          B
        </motion.div>

        {/* Floating Tech Badges */}
        <motion.div variants={itemVariants} className="flex justify-center gap-4 mb-6">
          <motion.span variants={floatingVariants} animate="animate" className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full text-sm text-cyan-400 backdrop-blur-sm">
            <Code2 size={16} /> React.js
          </motion.span>
          <motion.span variants={floatingVariants} animate="animate" transition={{ delay: 0.5, duration: 3, repeat: Infinity }} className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full text-sm text-blue-400 backdrop-blur-sm">
            <Database size={16} /> Node / Express
          </motion.span>
          <motion.span variants={floatingVariants} animate="animate" transition={{ delay: 1, duration: 3, repeat: Infinity }} className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full text-sm text-teal-400 backdrop-blur-sm">
            <Layout size={16} /> MongoDB
          </motion.span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Bhagyaraj</span>
        </motion.h1>
        
        <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl font-bold text-slate-300 mb-6">
          MERN Stack Developer
        </motion.h2>

        {/* Expanded Content */}
        <motion.p variants={itemVariants} className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
          I blend the logical precision of mechanical engineering with modern full-stack technologies and structured project management to build robust, scalable, and highly efficient digital solutions.
        </motion.p>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 px-8 py-4 bg-cyan-500 text-slate-950 rounded-full font-bold hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]"
          >
            View My Work
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-slate-700 text-slate-300 rounded-full font-bold hover:bg-slate-800 hover:border-slate-600 transition-all"
          >
            <FileText size={20} />
            Download Resume
          </motion.button>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Header;