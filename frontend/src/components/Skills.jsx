import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Terminal, Server, Database } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming & Logic',
      icon: <Terminal className="w-6 h-6 text-accent-cyan-light group-hover:text-cyan-300 transition-colors" />,
      skills: [
        { name: 'Java', desc: 'Core OOP, Collections, Multithreading' },
        { name: 'Data Structures & Algorithms', desc: 'Problem Solving & Logic' },
        { name: 'JavaScript', desc: 'ES6+, Async Programming' },
      ],
    },
    {
      title: 'Frontend Development',
      icon: <Layout className="w-6 h-6 text-accent-cyan-light group-hover:text-cyan-300 transition-colors" />,
      skills: [
        { name: 'React.js', desc: 'Hooks, Context API, Components' },
        { name: 'HTML', desc: 'Semantic & Accessible Structure' },
        { name: 'CSS', desc: 'Responsive Design, Flexbox, Grid' },
      ],
    },
    {
      title: 'Backend & MERN',
      icon: <Server className="w-6 h-6 text-accent-blue-light group-hover:text-blue-300 transition-colors" />,
      skills: [
        { name: 'MERN Stack', desc: 'Full-Stack SPA Integration' },
        { name: 'Node.js', desc: 'Event-driven Server Environment' },
        { name: 'Express.js', desc: 'Routing & RESTful API Middleware' },
      ],
    },
    {
      title: 'Databases & Tools',
      icon: <Database className="w-6 h-6 text-accent-blue-light group-hover:text-blue-300 transition-colors" />,
      skills: [
        { name: 'MongoDB', desc: 'NoSQL Document Store, Mongoose' },
        { name: 'SQL', desc: 'Relational Databases, Schema Queries' },
        { name: 'Git & GitHub', desc: 'Version Control & Collaboration' },
      ],
    },
  ];

  return (
    <section id="skills" className="py-28 relative overflow-hidden bg-black/5">
      {/* Background Soft Cyber Lightings */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-accent-blue/5 filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-80 h-80 rounded-full bg-accent-cyan/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-[0_0_20px_rgba(6,182,212,0.25)]">Skills</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto font-light text-sm sm:text-base leading-relaxed">
            Technologies and tools I specialize in to build modern, interactive, and high-performance web applications.
          </p>
          <div className="w-16 h-1 bg-gradient-cyan-blue mx-auto rounded-full mt-4" />
        </div>

        {/* Categories Grid (2x2 Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
              className="glass-panel border-cyan-500/10 p-8 sm:p-10 rounded-3xl hover:border-cyan-400/30 hover:shadow-[0_0_25px_rgba(6,182,212,0.08)] transition-all duration-300 relative group flex flex-col"
            >
              {/* Card Header */}
              <div className="flex items-center space-x-4 mb-8">
                <div className="p-3 bg-[#030712]/80 border border-zinc-800/80 rounded-xl group-hover:scale-110 group-hover:border-cyan-500/30 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.05)]">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white font-display">
                  {category.title}
                </h3>
              </div>

              {/* Skills Grid List */}
              <div className="grid grid-cols-1 gap-4 flex-grow">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="p-4 rounded-xl bg-[#030712]/50 border border-cyan-500/10 hover:border-cyan-400/30 hover:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all duration-300 flex flex-col space-y-1 relative overflow-hidden group/tile"
                  >
                    {/* Gradient hover background highlight */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover/tile:opacity-100 transition-opacity duration-300" />
                    
                    <span className="text-zinc-200 font-semibold text-sm tracking-wide z-10 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover/tile:bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-colors" />
                      {skill.name}
                    </span>
                    <span className="text-zinc-400 text-xs font-light z-10 pl-3.5 leading-relaxed">
                      {skill.desc}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
