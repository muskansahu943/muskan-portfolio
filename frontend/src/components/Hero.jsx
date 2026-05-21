import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from './CustomIcons';

// Custom lightweight Typing Effect Component
const TypingText = ({ words, typingSpeed = 100, deletingSpeed = 50, delay = 2000 }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const activeWord = words[currentWordIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && currentText === activeWord) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, delay]);

  return (
    <span className="text-accent-cyan-light font-semibold border-r-2 border-accent-cyan-light animate-pulse pr-1">
      {currentText}
    </span>
  );
};

const Hero = () => {
  const words = ['Java Developer', 'MERN Stack Developer', 'Full-Stack Developer'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center pt-28 overflow-hidden"
    >
      {/* Background Soft Cyber Lightings */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-accent-cyan/10 filter blur-[90px] animate-pulse-slow glow-cyan pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent-blue/10 filter blur-[110px] animate-float glow-blue pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex-grow flex flex-col justify-center items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center mt-4"
        >
          {/* Circular profile image with glowing border & floating animation */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="group relative w-32 h-32 sm:w-40 sm:h-40 mb-8 rounded-full p-[2px] bg-gradient-to-tr from-cyan-500/40 via-white/10 to-blue-500/40 shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all duration-300 animate-float"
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
            {/* Ambient Back Glow Ring */}
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 filter blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300" />
          </motion.div>

          {/* Large Neon Cyan Hero Text */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-7xl md:text-8xl font-display font-bold tracking-tight text-white mb-6 leading-none"
          >
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-[0_0_30px_rgba(34,211,238,0.2)]">Muskan Sahu</span>
          </motion.h1>

          {/* Typing Effect for Roles */}
          <motion.div
            variants={itemVariants}
            className="text-xl sm:text-3xl text-zinc-300 max-w-2xl font-light mb-8 h-10 flex items-center justify-center"
          >
            <span className="mr-2">I am a</span>
            <TypingText words={words} />
          </motion.div>



          {/* Social Icons */}
          <motion.div
            variants={itemVariants}
            className="flex items-center space-x-5"
          >
            <a
              href="https://github.com/muskansahu943"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-zinc-950/40 rounded-xl border border-cyan-500/10 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.05)]"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/muskansahu22"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-zinc-950/40 rounded-xl border border-cyan-500/10 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.05)]"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:muskansahu74289@gmail.com"
              className="p-3 bg-zinc-950/40 rounded-xl border border-cyan-500/10 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.05)]"
              aria-label="Email Address"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Resume Button */}
          <motion.div
            variants={itemVariants}
            className="mt-10"
          >
            <motion.a
              href="/muskan_sahu_resume.pdf"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center space-x-2.5 px-8 py-4 rounded-xl bg-[#030712]/60 hover:bg-[#030712]/30 text-white font-mono font-medium text-sm border border-cyan-500/25 hover:border-cyan-400/50 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] backdrop-blur-md transition-all duration-300 relative overflow-hidden group"
            >
              {/* Inner glowing layer */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              
              {/* Resume Icon */}
              <svg 
                className="w-4 h-4 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Download Resume</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
