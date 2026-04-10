import React from 'react';
import { motion } from 'framer-motion';
import { 
  Atom, 
  Server, 
  FileCode2, 
  Palette, 
  Wind, 
  Cpu, 
  Database, 
  Braces, 
  Network 
} from 'lucide-react';

const Skills = () => {
  // Mapping skills to Lucide icons and their official brand colors
  const skills = [
    { name: 'React', icon: <Atom size={32} />, color: 'group-hover:text-[#61DAFB]', border: 'hover:border-[#61DAFB]/50', shadow: 'hover:shadow-[0_0_20px_rgba(97,218,251,0.2)]' },
    { name: 'Node.js', icon: <Server size={32} />, color: 'group-hover:text-[#339933]', border: 'hover:border-[#339933]/50', shadow: 'hover:shadow-[0_0_20px_rgba(51,153,51,0.2)]' },
    { name: 'Express.js', icon: <Cpu size={32} />, color: 'group-hover:text-[#ffffff]', border: 'hover:border-[#ffffff]/50', shadow: 'hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]' },
    { name: 'MongoDB', icon: <Database size={32} />, color: 'group-hover:text-[#47A248]', border: 'hover:border-[#47A248]/50', shadow: 'hover:shadow-[0_0_20px_rgba(71,162,72,0.2)]' },
    { name: 'JavaScript', icon: <Braces size={32} />, color: 'group-hover:text-[#F7DF1E]', border: 'hover:border-[#F7DF1E]/50', shadow: 'hover:shadow-[0_0_20px_rgba(247,223,30,0.2)]' },
    { name: 'Tailwind CSS', icon: <Wind size={32} />, color: 'group-hover:text-[#06B6D4]', border: 'hover:border-[#06B6D4]/50', shadow: 'hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]' },
    { name: 'HTML5', icon: <FileCode2 size={32} />, color: 'group-hover:text-[#E34F26]', border: 'hover:border-[#E34F26]/50', shadow: 'hover:shadow-[0_0_20px_rgba(227,79,38,0.2)]' },
    { name: 'CSS3', icon: <Palette size={32} />, color: 'group-hover:text-[#1572B6]', border: 'hover:border-[#1572B6]/50', shadow: 'hover:shadow-[0_0_20px_rgba(21,114,182,0.2)]' },
    { name: 'Microservices', icon: <Network size={32} />, color: 'group-hover:text-[#FF9900]', border: 'hover:border-[#FF9900]/50', shadow: 'hover:shadow-[0_0_20px_rgba(255,153,0,0.2)]' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 10 }
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-900/50">
      <div className="max-w-5xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Arsenal</h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit enabling me to build scalable full-stack applications, 
            from intuitive user interfaces to robust backend architectures.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className={`group flex flex-col items-center justify-center p-6 bg-slate-800/80 rounded-2xl border border-slate-700 backdrop-blur-sm transition-all duration-300 cursor-pointer ${skill.border} ${skill.shadow}`}
            >
              <div className={`text-slate-400 transition-colors duration-300 mb-4 ${skill.color}`}>
                {skill.icon}
              </div>
              <span className="font-medium text-slate-300 group-hover:text-white transition-colors">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;