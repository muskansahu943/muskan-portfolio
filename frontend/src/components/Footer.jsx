import React from 'react';
import { Heart, Mail } from 'lucide-react';
import { Github, Linkedin } from './CustomIcons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="border-t border-zinc-900 bg-zinc-950/40 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Info */}
        <div className="text-center md:text-left">
          <a
            href="#hero"
            onClick={scrollToTop}
            className="text-white font-display font-bold text-lg tracking-wide hover:text-cyan-400 transition-colors"
          >
            Muskan<span className="text-accent-cyan-light font-medium">Sahu</span>
          </a>
          <p className="text-zinc-500 text-xs mt-1.5">
            &copy; {currentYear} Muskan Sahu. All rights reserved.
          </p>
        </div>

        {/* Signature */}
        <div className="flex items-center space-x-1.5 text-zinc-500 text-xs font-mono text-center">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
          <span>using MERN & Tailwind v4</span>
        </div>

        {/* Social Links */}
        <div className="flex items-center space-x-5">
          <a
            href="https://github.com/muskansahu943"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-cyan-400 transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/muskansahu22"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-cyan-400 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:muskansahu74289@gmail.com"
            className="text-zinc-500 hover:text-cyan-400 transition-colors"
            aria-label="Email Address"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
