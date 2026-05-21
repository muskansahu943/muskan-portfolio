import React, { useState } from 'react';
import axios from 'axios';
import { Mail, MapPin, Send, AlertCircle, CheckCircle2, MessageSquare } from 'lucide-react';
import { Github, Linkedin } from './CustomIcons';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formState, setFormState] = useState({
    status: 'idle',
    error: '',
  });

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/contact';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (formState.status === 'error') {
      setFormState({ status: 'idle', error: '' });
    }
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Name is required';
    if (!formData.email.trim()) return 'Email is required';
    
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(formData.email)) return 'Please enter a valid email address';
    
    if (!formData.message.trim()) return 'Message is required';
    if (formData.message.trim().length < 10) return 'Message must be at least 10 characters long';
    
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setFormState({
        status: 'error',
        error: validationError,
      });
      return;
    }

    setFormState({ status: 'submitting', error: '' });

    try {
      const response = await axios.post(API_URL, formData);
      if (response.data.success) {
        setFormState({ status: 'success', error: '' });
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      } else {
        setFormState({
          status: 'error',
          error: response.data.message || 'Submission failed. Please try again.',
        });
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      const errMsg = err.response?.data?.message || 'Failed to send message. Make sure the backend server is running and try again.';
      setFormState({
        status: 'error',
        error: errMsg,
      });
    }
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            Get in <span className="text-gradient-cyan-blue drop-shadow-[0_0_15px_rgba(6,182,212,0.15)]">Touch</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto font-light text-sm sm:text-base">
            Have a project in mind, a job opportunity, or just want to say hello? Drop a message!
          </p>
          <div className="w-16 h-1 bg-gradient-cyan-blue mx-auto rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Contact Details (Left Column) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white font-display">
                Let's discuss something great.
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                I am actively looking for software development roles, freelancing gigs, and open-source collaborations. Feel free to contact me using the form or direct social links.
              </p>

              {/* Info Items */}
              <div className="space-y-6 pt-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-zinc-950/60 rounded-xl border border-cyan-500/10 text-accent-cyan-light shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.05)]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-zinc-500 text-xs font-semibold uppercase tracking-wider font-mono">Email Me</h4>
                    <a
                      href="mailto:muskansahu74289@gmail.com"
                      className="text-white hover:text-cyan-400 transition-colors text-sm font-medium"
                    >
                      muskansahu74289@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-zinc-950/60 rounded-xl border border-cyan-500/10 text-accent-blue-light shrink-0 shadow-[0_0_10px_rgba(37,99,235,0.05)]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-zinc-500 text-xs font-semibold uppercase tracking-wider font-mono">Location</h4>
                    <p className="text-white text-sm font-medium">India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Network Links */}
            <div className="pt-8 border-t border-cyan-500/10">
              <h4 className="text-zinc-500 text-xs font-semibold uppercase tracking-wider font-mono mb-4">Connect with me</h4>
              <div className="flex space-x-4">
                <a
                  href="https://github.com/muskansahu943"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-zinc-950/60 rounded-xl border border-cyan-500/10 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 shadow-[0_0_10px_rgba(6,182,212,0.02)]"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/muskansahu22"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-zinc-950/60 rounded-xl border border-cyan-500/10 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 shadow-[0_0_10px_rgba(6,182,212,0.02)]"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="mailto:muskansahu74289@gmail.com"
                  className="p-3 bg-zinc-950/60 rounded-xl border border-cyan-500/10 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 shadow-[0_0_10px_rgba(6,182,212,0.02)]"
                  aria-label="Email Address"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form (Right Column) */}
          <div className="lg:col-span-7">
            <div className="glass-panel border-cyan-500/10 p-8 rounded-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Status Alerts */}
                {formState.status === 'success' && (
                  <div className="flex items-center space-x-3 p-4 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 rounded-xl text-sm animate-pulse-slow">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Thank you! Your message has been saved in MongoDB successfully.</span>
                  </div>
                )}

                {formState.status === 'error' && (
                  <div className="flex items-center space-x-3 p-4 bg-rose-950/40 border border-rose-500/30 text-rose-400 rounded-xl text-sm">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{formState.error}</span>
                  </div>
                )}

                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider font-mono">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-[#030712]/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-accent-cyan-light transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider font-mono">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full bg-[#030712]/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-accent-blue-light transition-colors"
                  />
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider font-mono">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this inquiry about?"
                    className="w-full bg-[#030712]/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-accent-cyan-light transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider font-mono">
                    Your Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full bg-[#030712]/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-accent-cyan-light transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={formState.status === 'submitting'}
                  className="flex items-center justify-center space-x-2 w-full px-6 py-4 rounded-xl bg-gradient-cyan-blue text-white font-medium text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] disabled:opacity-55 disabled:hover:scale-100 cursor-pointer"
                >
                  {formState.status === 'submitting' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
