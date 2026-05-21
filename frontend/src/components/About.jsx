import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, ExternalLink } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-28 relative overflow-hidden bg-black/10">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-10 w-72 h-72 rounded-full bg-accent-cyan/5 filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-accent-blue/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-[0_0_20px_rgba(6,182,212,0.25)]">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-cyan-blue mx-auto rounded-full" />
        </div>

        {/* 3 Modern Skill Badges at the top */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-16">
          <span className="px-4 py-2 rounded-full bg-cyan-950/20 border border-cyan-500/30 text-accent-cyan-light text-xs sm:text-sm font-mono font-medium shadow-[0_0_15px_rgba(6,182,212,0.1)]">
            MERN Stack Developer
          </span>
          <span className="px-4 py-2 rounded-full bg-blue-950/20 border border-blue-500/30 text-accent-blue-light text-xs sm:text-sm font-mono font-medium shadow-[0_0_15px_rgba(59,130,246,0.1)]">
            Java Developer
          </span>
          <span className="px-4 py-2 rounded-full bg-cyan-950/20 border border-cyan-500/30 text-accent-cyan-light text-xs sm:text-sm font-mono font-medium shadow-[0_0_15px_rgba(6,182,212,0.1)]">
            DSA Enthusiast
          </span>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left Column: Glassmorphism Content Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel border-cyan-500/10 p-8 sm:p-10 rounded-3xl hover:border-cyan-400/30 shadow-[0_0_30px_rgba(6,182,212,0.03)] hover:shadow-[0_0_30px_rgba(6,182,212,0.08)] transition-all duration-300"
            >
              <div className="space-y-6 text-zinc-300 leading-relaxed text-sm sm:text-base font-sans">
                <p>
                  I am Muskan Sahu, a B.Tech Computer Science Engineering graduate from SAGE University Bhopal with a CGPA of 7.34.
                </p>
                <p>
                  I am passionate about Full-Stack Development, Java, and problem solving using DSA. Completed internship at Netlink Software Private Limited, where I gained practical experience in software development and modern web technologies.
                </p>
                <p>
                  I enjoy building responsive and scalable web applications using the MERN stack and continuously improving my technical skills.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Profile Photo with neon glow and floating animation */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="group relative w-48 h-48 sm:w-64 sm:h-64 rounded-full p-[2px] bg-gradient-to-tr from-cyan-500/40 via-white/10 to-blue-500/40 shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all duration-300 animate-float"
            >
              <div className="w-full h-full rounded-full overflow-hidden border border-zinc-900 bg-[#030712]/70 backdrop-blur-xl">
                <img
                  src="/images/profile.png"
                  alt="Muskan Sahu Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80';
                  }}
                />
              </div>
              {/* Soft blue/cyan glow behind the image */}
              <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 filter blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300" />
            </motion.div>
          </div>
        </div>

        {/* Bottom Stats Section */}
        <div className="border-t border-cyan-500/10 pt-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* CGPA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-panel border-cyan-500/10 p-6 rounded-2xl text-center hover:border-cyan-400/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all duration-300 flex flex-col justify-center items-center group cursor-default"
            >
              <div className="p-2.5 bg-cyan-950/20 border border-cyan-500/20 rounded-xl mb-3 text-accent-cyan-light transition-transform duration-300 group-hover:scale-110">
                <BookOpen className="w-5 h-5" />
              </div>
              <h4 className="text-zinc-500 text-xs font-mono uppercase tracking-wider mb-1">CGPA</h4>
              <div className="text-white text-2xl font-bold font-display text-gradient-cyan-blue">
                7.34
              </div>
            </motion.div>

            {/* Internship */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-panel border-cyan-500/10 p-6 rounded-2xl text-center hover:border-cyan-400/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all duration-300 flex flex-col justify-center items-center group cursor-default"
            >
              <div className="p-2.5 bg-blue-950/20 border border-blue-500/20 rounded-xl mb-3 text-accent-blue-light transition-transform duration-300 group-hover:scale-110">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-zinc-500 text-xs font-mono uppercase tracking-wider mb-1">Internship</h4>
              <a
                href="https://netlink.com/"
                target="_blank"
                rel="noreferrer"
                className="text-white hover:text-cyan-400 font-bold font-display text-sm transition-colors inline-flex items-center gap-1 group/link"
              >
                <span>Netlink Software</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
              <p className="text-zinc-400 text-xs font-mono mt-0.5">Pvt. Ltd.</p>
              <p className="text-zinc-400 text-[10px] font-mono mt-1">7 Oct 2025 - 20 Apr 2026</p>
            </motion.div>

            {/* Graduation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-panel border-cyan-500/10 p-6 rounded-2xl text-center hover:border-cyan-400/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all duration-300 flex flex-col justify-center items-center group cursor-default"
            >
              <div className="p-2.5 bg-cyan-950/20 border border-cyan-500/20 rounded-xl mb-3 text-accent-cyan-light transition-transform duration-300 group-hover:scale-110">
                <Calendar className="w-5 h-5" />
              </div>
              <h4 className="text-zinc-500 text-xs font-mono uppercase tracking-wider mb-1">Graduation</h4>
              <div className="text-white text-lg font-bold font-display">
                B.Tech CSE 2025
              </div>
              <p className="text-zinc-400 text-xs font-mono mt-0.5">SAGE University</p>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
