import React from 'react';
import { motion } from 'framer-motion';
// Fixed Import: Swapped Github for Code2
import { ExternalLink, Code2, MonitorPlay } from 'lucide-react'; 

const Projects = () => {
  const projects = [
    { 
      title: "cQube", 
      desc: "Data analytics and visualization platform tailored for large-scale educational assessments. Features complex data parsing and interactive dashboards.", 
      tech: "MERN Stack, D3.js",
      tags: ["Enterprise", "Analytics"]
    },
    { 
      title: "Netflix Clone", 
      desc: "Full-featured streaming interface replica. Includes dynamic data fetching from TMDB, user authentication, and seamless trailer playback.", 
      tech: "React, Firebase, Tailwind CSS",
      tags: ["Frontend", "API Integration"]
    },

  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 12 }
    }
  };

  return (
    <section id="projects" className="py-24 bg-slate-800/20">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group flex flex-col bg-slate-800 rounded-3xl border border-slate-700 overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:border-cyan-500/50 relative"
            >
              <div className="h-48 bg-slate-900 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-500 via-slate-900 to-slate-900 group-hover:scale-110 transition-transform duration-700"></div>
                <MonitorPlay className="w-16 h-16 text-slate-700 group-hover:text-cyan-500/50 group-hover:scale-110 transition-all duration-500 z-10" />
                
                <div className="absolute inset-0 bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20 backdrop-blur-sm">
                  {/* Replaced Github with Code2 here */}
                  <a href="#github" title="View Source Code" className="p-3 bg-slate-800 rounded-full text-white hover:text-cyan-400 hover:bg-slate-700 transition-colors">
                    <Code2 size={20} />
                  </a>
                  <a href="#live" title="View Live Site" className="p-3 bg-cyan-500 rounded-full text-slate-900 hover:bg-cyan-400 transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col relative z-30 bg-slate-800">
                <div className="flex gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-900/50 text-cyan-400 text-[10px] font-bold rounded-full uppercase tracking-wider border border-slate-700/50">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                <p className="text-slate-400 mb-6 flex-1 text-sm leading-relaxed">{project.desc}</p>
                
                <div className="pt-4 border-t border-slate-700/50">
                  <span className="text-xs font-mono text-slate-400 group-hover:text-cyan-200 transition-colors">{project.tech}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;