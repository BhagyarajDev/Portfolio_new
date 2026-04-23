import React from "react";

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
    <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
      <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Bhagyaraj.dev
      </h2>
      <div className="space-x-8 hidden md:flex text-sm font-medium">
        <a href="#home" className="hover:text-cyan-400 transition">
          Home
        </a>

        <a href="#skills" className="hover:text-cyan-400 transition">
          Skills
        </a>
        <a href="#projects" className="hover:text-cyan-400 transition">
          Projects
        </a>
        <a href="#services" className="hover:text-cyan-400 transition">
          Services
        </a>
      </div>
    </div>
  </nav>
);

export default Navbar;
