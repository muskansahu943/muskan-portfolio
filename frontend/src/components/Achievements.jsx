import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Server, Cpu } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: <GraduationCap className="w-6 h-6 text-accent-cyan-light" />,
      title: 'B.Tech Graduate',
      description: 'Completed B.Tech in Computer Science Engineering with CGPA 7.34 from SAGE University Bhopal.',
      glowClass: 'group-hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] group-hover:border-cyan-500/30'
    },
    {
      icon: <Briefcase className="w-6 h-6 text-accent-blue-light" />,
      title: 'Internship Experience',
      description: 'Successfully completed internship at Netlink Bhopal from Oct 2025 to Apr 2026.',
      glowClass: 'group-hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] group-hover:border-blue-500/30'
    },
    {
      icon: <Server className="w-6 h-6 text-accent-cyan-light" />,
      title: 'MERN Stack Development',
      description: 'Built modern responsive full-stack applications using MERN stack technologies.',
      glowClass: 'group-hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] group-hover:border-cyan-500/30'
    },
    {
      icon: <Cpu className="w-6 h-6 text-accent-blue-light" />,
      title: 'DSA & Problem Solving',
      description: 'Strong understanding of Data Structures, Algorithms, Java, and SQL.',
      glowClass: 'group-hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] group-hover:border-blue-500/30'
    }
  ];

  return (
    <section id="achievements" className="py-28 relative overflow-hidden bg-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            Accomplishments & <span className="text-gradient-cyan-blue drop-shadow-[0_0_15px_rgba(6,182,212,0.15)]">Achievements</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto font-light text-sm sm:text-base">
            My accomplishments and milestones so far.
          </p>
          <div className="w-16 h-1 bg-gradient-cyan-blue mx-auto rounded-full mt-4" />
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="glass-panel border-cyan-500/10 p-8 rounded-2xl flex items-start space-x-6 hover:border-cyan-400/30 hover:bg-cyan-950/5 transition-all duration-300 group cursor-default"
            >
              {/* Glowing Icon Container */}
              <div className={`p-4 bg-[#030712]/90 border border-zinc-800/80 rounded-xl shrink-0 transition-all duration-300 ${item.glowClass}`}>
                {item.icon}
              </div>

              {/* Text details */}
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white font-display transition-colors group-hover:text-accent-cyan-light">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
