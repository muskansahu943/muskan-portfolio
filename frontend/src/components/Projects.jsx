import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Github } from './CustomIcons';

const Projects = () => {
  const projects = [
    {
      title: 'FarmVikas',
      description: 'A full-stack agricultural platform designed to empower farmers by providing current crop market rates, AI weather advisory, direct peer-to-peer produce marketplace, and discussion forums to bridge the information gap.',
      image: '/images/farmvikas.png',
      tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Chart.js', 'OpenWeatherAPI'],
      liveLink: 'https://github.com',
      githubLink: 'https://github.com',
    },
    {
      title: 'Amazon Clone',
      description: 'A complete MERN stack e-commerce web application featuring user authentication, product catalog, search filters, interactive shopping cart, order summary pages, and simulated payment gateway.',
      image: '/images/amazon_clone.png',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux Toolkit', 'TailwindCSS'],
      liveLink: 'https://github.com',
      githubLink: 'https://github.com',
    },
    {
      title: 'Airbnb Clone',
      description: 'A vacation rental booking platform with full CRUD operations. Users can explore listed rentals, view pricing/availability, make bookings, post reviews, and list their own rental properties.',
      image: '/images/airbnb_clone.png',
      tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Cloudinary API', 'Mapbox SDK'],
      liveLink: 'https://github.com',
      githubLink: 'https://github.com',
    },
  ];

  return (
    <section id="projects" className="py-28 relative overflow-hidden bg-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            Featured <span className="text-gradient-cyan-blue drop-shadow-[0_0_15px_rgba(6,182,212,0.15)]">Projects</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto font-light text-sm sm:text-base">
            A hand-picked selection of full-stack MERN projects I built to solve real-world problems.
          </p>
          <div className="w-16 h-1 bg-gradient-cyan-blue mx-auto rounded-full mt-4" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel border-cyan-500/10 rounded-2xl overflow-hidden hover:border-cyan-400/30 flex flex-col h-full hover:bg-cyan-950/5 hover:shadow-[0_0_20px_rgba(6,182,212,0.08)] transition-all duration-300 group"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden aspect-video bg-zinc-950/40 border-b border-cyan-500/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark to-transparent opacity-60" />
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-white mb-3 font-display">
                  {project.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="text-[10px] px-2.5 py-1 rounded-md bg-[#030712]/80 border border-zinc-800/80 text-cyan-300 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center space-x-4 pt-4 border-t border-cyan-500/10">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2 text-sm text-zinc-400 hover:text-cyan-400 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>Source</span>
                  </a>
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2 text-sm text-accent-cyan-light hover:text-white transition-colors ml-auto"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
