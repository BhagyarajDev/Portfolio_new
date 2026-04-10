import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Layers3, DatabaseZap, LayoutGrid } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Layers3 className="w-10 h-10 text-cyan-400 mb-4" />,
      title: "MERN Stack Development",
      desc: "Architecting scalable single-page applications (SPAs) using the complete MERN ecosystem (MongoDB, Express, React, Node.js), ensuring performance and responsiveness."
    },
    {
      icon: <Palette className="w-10 h-10 text-cyan-400 mb-4" />,
      title: "UI / UX Design",
      desc: "Creating intuitive, user-centric interfaces through comprehensive research, user journey mapping, and interactive prototyping to deliver high-fidelity designs."
    },
    {
      icon: <LayoutGrid className="w-10 h-10 text-cyan-400 mb-4" />,
      title: "Google Project Management",
      desc: "Leveraging structured Google methodologies to define clear scopes, mitigate risks, and manage timelines, ensuring disciplined and efficient delivery of complex projects."
    },
    {
      icon: <DatabaseZap className="w-10 h-10 text-cyan-400 mb-4" />,
      title: "Backend & database Design",
      desc: "Integrating logical engineering precision into robust RESTful API design and complex database schema modeling for efficient data storage and retrieval."
    },
  ];

  // Animation variants for the staggered container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25, // Stagger effect: children appear one by one
      },
    },
  };

  // Animation variants for each card
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 10,
      },
    },
  };

  return (
    <section id="services" className="py-24 max-w-6xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">What I Do</h2>
        <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
      </div>

      <motion.div 
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }} // Trigger when 30% of section is in view
        variants={containerVariants}
      >
        {services.map((service, index) => (
          <motion.div 
            key={index}
            variants={cardVariants}
            className="p-8 bg-slate-800/50 rounded-3xl border border-slate-700 backdrop-blur-sm 
                       relative overflow-hidden transition-all duration-300
                       hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]
                       group"
          >
            {/* The Icon */}
            {service.icon}

            {/* Title with a unique hover color change */}
            <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-slate-400 leading-relaxed text-sm">
              {service.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Services;