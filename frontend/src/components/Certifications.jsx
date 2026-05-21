import React from 'react';
import { motion } from 'framer-motion';
import { Award, Cloud, BarChart3, Briefcase, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      icon: <Award className="w-6 h-6 text-accent-cyan-light animate-pulse-slow" />,
      title: 'NPTEL Java Programming Certificate',
      description: 'Successfully completed the NPTEL Java Programming certification and strengthened my understanding of Java programming, OOP concepts, problem-solving, and software development fundamentals.',
      badge: 'Java Certified',
      glowColor: 'rgba(6, 182, 212, 0.15)',
      borderColor: 'hover:border-cyan-400/40',
      link: '/images/nptel_java_certificate.pdf'
    },
    {
      icon: <Cloud className="w-6 h-6 text-accent-blue-light animate-pulse-slow" />,
      title: 'NPTEL Cloud Computing Certificate',
      description: 'Successfully completed the NPTEL Cloud Computing course and gained knowledge of cloud concepts, virtualization, distributed systems, and cloud services.',
      badge: 'Cloud Certified',
      glowColor: 'rgba(59, 130, 246, 0.15)',
      borderColor: 'hover:border-blue-400/40',
      link: '/images/nptel_cloud_certificate.pdf'
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-accent-cyan-light animate-pulse-slow" />,
      title: 'Lumenore Certificate',
      description: 'Successfully completed the Lumenore certification program and gained knowledge of business intelligence, analytics, dashboards, data visualization, and modern data-driven technologies.',
      badge: 'BI Certified',
      glowColor: 'rgba(6, 182, 212, 0.15)',
      borderColor: 'hover:border-cyan-400/40',
      link: '/images/lumenore_certificate.pdf'
    },
    {
      icon: <Briefcase className="w-6 h-6 text-accent-cyan-light animate-pulse-slow" />,
      title: 'Netlink Internship Certificate',
      description: 'Successfully completed internship training at Netlink Bhopal and gained hands-on experience in software development, MERN stack technologies, teamwork, and real-world project development.',
      badge: 'Internship',
      glowColor: 'rgba(6, 182, 212, 0.15)',
      borderColor: 'hover:border-cyan-400/40',
      link: '/images/netlink_internship_certificate.png'
    },
    {
      icon: <Briefcase className="w-6 h-6 text-accent-blue-light animate-pulse-slow" />,
      title: 'Prodigy InfoTech Internship Certificate',
      description: 'Successfully completed a 1-month internship at Prodigy InfoTech and gained practical exposure to software development, problem solving, and modern web technologies.',
      badge: '1 Month Internship',
      glowColor: 'rgba(59, 130, 246, 0.15)',
      borderColor: 'hover:border-blue-400/40',
      link: '/images/prodigy_infotech_certificate.pdf'
    }
  ];

  return (
    <section id="certifications" className="py-28 relative overflow-hidden bg-black/5">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-accent-cyan/5 filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent-blue/5 filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            Professional <span className="text-gradient-cyan-blue drop-shadow-[0_0_15px_rgba(6,182,212,0.15)]">Certifications</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto font-light text-sm sm:text-base">
            Verified credentials and training completed during my academic and professional career.
          </p>
          <div className="w-16 h-1 bg-gradient-cyan-blue mx-auto rounded-full mt-4" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certifications.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`glass-panel border-cyan-500/10 p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 group cursor-default relative overflow-hidden ${item.borderColor} hover:bg-cyan-950/5 hover:shadow-[0_0_30px_rgba(6,182,212,0.08)] ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {/* Completion badge */}
              <div className="absolute top-6 right-6 px-2.5 py-0.5 text-[9px] font-mono font-medium uppercase bg-cyan-955/20 text-accent-cyan-light border border-cyan-500/30 rounded-md tracking-wider shadow-[0_0_10px_rgba(6,182,212,0.1)]">
                {item.badge}
              </div>

              <div className="space-y-6">
                {/* Glowing Icon Container */}
                <div className="w-fit p-4 bg-[#030712]/90 border border-zinc-800/80 rounded-xl shrink-0 transition-all duration-300 relative group-hover:border-cyan-500/30 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                  {item.icon}
                  <div className="absolute inset-0 -z-10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" style={{ backgroundColor: item.glowColor }} />
                </div>

                {/* Text details */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white font-display transition-colors group-hover:text-accent-cyan-light pr-12">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* View Certificate Button */}
              <div className="mt-8">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-block"
                >
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-medium text-[#030712] bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.45)] transition-all duration-300"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
