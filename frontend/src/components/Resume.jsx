import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Download, Calendar, ExternalLink } from 'lucide-react';

const Resume = () => {
  const [activeTab, setActiveTab] = useState('experience');

  const experience = [
    {
      role: 'Software Development Intern',
      company: 'Netlink Bhopal',
      url: 'https://netlink.com/',
      duration: 'October 2025 – April 2026',
      description: 'Worked on modern web technologies and gained practical experience in full-stack development, software engineering practices, frontend/backend integration, and collaborative project development.',
      highlights: [
        'Built responsive web interfaces and features using MERN stack',
        'Contributed to database operations and query writing',
        'Collaborated with senior engineers on application deployment flows'
      ],
      certificateLink: '/images/netlink_internship_certificate.png'
    },
    {
      role: 'Web Development Intern',
      company: 'Prodigy InfoTech',
      url: 'https://prodigyinfotech.dev/',
      duration: '1 Month Internship',
      description: 'Completed a 1-month Web Development internship at Prodigy InfoTech where I gained practical experience in frontend and full-stack web development, responsive UI design, modern web technologies, and project-based learning.',
      highlights: [
        'Developed responsive web interfaces and features using modern frontend technologies',
        'Implemented client-side interactivity and user experience optimizations',
        'Gained hands-on experience through project-based learning assignments'
      ],
      certificateLink: '/images/prodigy_infotech_certificate.pdf'
    }
  ];

  const education = [
    {
      role: 'B.Tech in Computer Science Engineering',
      company: 'SAGE University Bhopal',
      url: 'https://sageuniversity.in/',
      duration: '2021 - 2025',
      description: 'Acquired core knowledge in software systems, database designs, computer architectures, and specialized full-stack MERN technologies.',
      highlights: [
        'CGPA: 7.34 / 10.0',
        'Specialization in software engineering and web platforms',
        'Built responsive web applications as academic laboratory capstones'
      ]
    },
    {
      role: '12th Standard',
      company: 'Saraswati Shishu Mandir Vidisha',
      duration: '2021',
      description: 'Completed board examinations specializing in science (Mathematics, Physics, Chemistry) and computer science basics.',
      highlights: [
        'Percentage: 85%',
        'Focus on analytical thinking and physics principles',
        'Developed foundational mathematical skills'
      ]
    },
    {
      role: '10th Standard',
      company: 'Saraswati Shishu Mandir Vidisha',
      duration: '2019',
      description: 'Completed secondary education covering comprehensive general sciences, algebra, and languages.',
      highlights: [
        'Percentage: 86%',
        'Maintained high academic standing'
      ]
    }
  ];

  const activeData = activeTab === 'experience' ? experience : education;

  const handleDownload = () => {
    window.open('/muskan_sahu_resume.pdf', '_blank');
  };

  return (
    <section id="resume" className="py-28 relative overflow-hidden bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            Education & <span className="text-gradient-cyan-blue drop-shadow-[0_0_15px_rgba(6,182,212,0.15)]">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-cyan-blue mx-auto rounded-full" />
        </div>

        {/* Tabs Control */}
        <div className="flex justify-center space-x-4 mb-16">
          <button
            onClick={() => setActiveTab('experience')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium font-mono text-sm transition-all duration-300 ${
              activeTab === 'experience'
                ? 'bg-gradient-cyan-blue text-white shadow-lg shadow-cyan-950/40'
                : 'glass-panel border-cyan-500/10 text-zinc-400 hover:text-white'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Work Experience</span>
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium font-mono text-sm transition-all duration-300 ${
              activeTab === 'education'
                ? 'bg-gradient-cyan-blue text-white shadow-lg shadow-cyan-950/40'
                : 'glass-panel border-cyan-500/10 text-zinc-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Education</span>
          </button>
        </div>

        {/* Timeline Content */}
        <div className="max-w-3xl mx-auto relative pl-6 sm:pl-8">
          {/* Vertical timeline line */}
          <div className="absolute left-[9px] sm:left-[11px] top-2 bottom-2 w-0.5 timeline-line" />

          {activeData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline Bullet */}
              <div className="absolute -left-[23px] sm:-left-[25px] top-1.5 w-[16px] h-[16px] sm:w-[20px] sm:h-[20px] rounded-full bg-[#030712] border-4 border-accent-cyan-light z-10 flex items-center justify-center shadow-lg shadow-cyan-500/20" />

              {/* Box Content */}
              <div className="glass-panel border-cyan-500/10 p-6 sm:p-8 rounded-2xl relative hover:border-cyan-400/30 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-white font-display">
                      {item.role}
                    </h3>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent-cyan-light hover:text-cyan-400 text-sm font-medium inline-flex items-center gap-1.5 group/link transition-colors relative py-0.5"
                      >
                        <span>{item.company}</span>
                        <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400 rounded-full scale-x-0 group-hover/link:scale-x-100 transition-transform origin-left shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                      </a>
                    ) : (
                      <p className="text-accent-cyan-light text-sm font-medium">
                        {item.company}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center space-x-1.5 text-zinc-400 text-xs sm:text-sm bg-zinc-950/60 px-3 py-1 rounded-full border border-zinc-800/80 w-fit">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.duration}</span>
                  </div>
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Highlights List */}
                <div className="border-t border-cyan-500/10 pt-4 mt-2">
                  <h4 className="text-xs font-semibold font-mono uppercase tracking-wider text-zinc-500 mb-2">Key Highlights:</h4>
                  <ul className="space-y-1.5 text-sm text-zinc-400">
                    {item.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="flex items-start space-x-2">
                        <span className="text-accent-cyan-light font-bold">✓</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Certificate Link */}
                {item.certificateLink && (
                  <div className="mt-6 pt-4 border-t border-cyan-500/10 flex justify-start">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-block"
                    >
                      <a
                        href={item.certificateLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-medium text-[#030712] bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.25)] hover:shadow-[0_0_20px_rgba(6,182,212,0.45)] transition-all duration-300"
                      >
                        <span>View Certificate</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </motion.div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Download Resume Button */}
        <div className="flex justify-center mt-16">
          <button
            onClick={handleDownload}
            className="flex items-center space-x-2 px-8 py-4 rounded-xl bg-gradient-cyan-blue text-white font-medium text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] group"
          >
            <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-300" />
            <span>Download Full Resume</span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default Resume;
