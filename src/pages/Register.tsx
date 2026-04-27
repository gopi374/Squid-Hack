
import React, { useState, useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
type FormData = {
  name: string;
  email: string;
  teamName: string;
  teamSize: string;
  track: string;
  github: string;
};

const initialFormData: FormData = {
  name: '',
  email: '',
  teamName: '',
  teamSize: '1',
  track: '',
  github: '',
};

import AnimatedSquidBackground from '../components/home/AnimatedSquidBackground';

const characterImages = [
  '/gunman.png',
  '/gunman1.png',
  '/gunman2.png',
  '/gunman3.png',
  '/squid_game_frontman.png'
];

const Register = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitting, setSubmitting] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % characterImages.length);
    }, 60000); // 1 minute

    return () => clearInterval(timer);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Registration submitted successfully!');
      setFormData(initialFormData);
      setSubmitting(false);
    }, 1500);
  };

  return (
    <MainLayout>
      <section className="relative pt-28 pb-16 min-h-screen overflow-hidden bg-[#020202]">
        {/* Background Layers */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.4)_0%,rgba(2,2,2,1)_100%)] z-0"></div>
          <AnimatedSquidBackground density="medium" className="z-10 opacity-40" />
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="container mx-auto px-4 relative z-10"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 max-w-7xl mx-auto">
            
            {/* Left Column: Frontman Character */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="hidden lg:block lg:w-5/12 relative group"
            >
              <div className="absolute -inset-4 bg-squid-pink/20 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={imageIndex}
                    src={characterImages[imageIndex]} 
                    alt="Squid Game Character" 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-2xl font-cyber text-white mb-2 tracking-widest">COMMANDER</h3>
                  <p className="text-squid-pink font-code text-sm tracking-tighter uppercase">Observing all contestants...</p>
                </div>
              </div>
              
              {/* Floating Decorative Elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 w-20 h-20 border border-squid-pink/30 rounded-full blur-[1px]"
              />
              <motion.div 
                animate={{ y: [0, 15, 0] }} 
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-10 -left-10 w-16 h-16 border border-squid-teal/30 rotate-45 blur-[1px]"
              />
            </motion.div>

            {/* Right Column: Registration Form */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="w-full lg:w-7/12"
            >
              <div className="text-center lg:text-left mb-8">
                <h1 className="text-4xl md:text-5xl font-cyber mb-4 leading-tight">
                  <span className="text-squid-pink drop-shadow-[0_0_10px_rgba(255,0,91,0.5)]">REGISTER</span> FOR <br className="hidden md:block" />
                  SQUID HACK 1.0
                </h1>
                <p className="text-gray-400 max-w-xl mx-auto lg:mx-0 font-light tracking-wide">
                  Enter the arena. Build, survive, and win at Squid Hack 1.0. <br />
                  Final verification is required for all candidates.
                </p>
              </div>

              <div className="bg-black/60 backdrop-blur-md border border-white/5 rounded-2xl p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden group">
                {/* Decorative scanning line animation */}
                <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,rgba(237,27,118,0.05)_50%,transparent_100%)] bg-[size:100%_400%] animate-[scan_8s_linear_infinite] pointer-events-none"></div>
                
                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                  {/* Personal Information */}
                  <div>
                    <h2 className="text-lg font-cyber mb-6 text-squid-teal flex items-center gap-3">
                      <span className="w-8 h-[1px] bg-squid-teal"></span>
                      PERSONAL INFO
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-[10px] font-cyber tracking-widest text-gray-500 uppercase">Candidate Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          placeholder="ENTER FULL NAME"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-squid-pink focus:outline-none focus:ring-1 focus:ring-squid-pink transition-all font-code text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-[10px] font-cyber tracking-widest text-gray-500 uppercase">Comm Link (Email)</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          placeholder="EMAIL@SQUID.COM"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-squid-pink focus:outline-none focus:ring-1 focus:ring-squid-pink transition-all font-code text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Team Information */}
                  <div>
                    <h2 className="text-lg font-cyber mb-6 text-squid-teal flex items-center gap-3">
                      <span className="w-8 h-[1px] bg-squid-teal"></span>
                      ALLIANCE INFO
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="teamName" className="text-[10px] font-cyber tracking-widest text-gray-500 uppercase">Alliance ID (Team Name)</label>
                        <input
                          type="text"
                          id="teamName"
                          name="teamName"
                          required
                          placeholder="TEAM NAME"
                          value={formData.teamName}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-squid-pink focus:outline-none focus:ring-1 focus:ring-squid-pink transition-all font-code text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="teamSize" className="text-[10px] font-cyber tracking-widest text-gray-500 uppercase">Alliance Size</label>
                        <select
                          id="teamSize"
                          name="teamSize"
                          required
                          value={formData.teamSize}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-squid-pink focus:outline-none focus:ring-1 focus:ring-squid-pink transition-all font-code text-sm appearance-none"
                        >
                          <option value="1" className="bg-[#0a0a0a]">Solo Operative</option>
                          <option value="2" className="bg-[#0a0a0a]">2 Members</option>
                          <option value="3" className="bg-[#0a0a0a]">3 Members</option>
                          <option value="4" className="bg-[#0a0a0a]">4 Members</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Hackathon Details */}
                  <div>
                    <h2 className="text-lg font-cyber mb-6 text-squid-teal flex items-center gap-3">
                      <span className="w-8 h-[1px] bg-squid-teal"></span>
                      MISSION TARGET
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="track" className="text-[10px] font-cyber tracking-widest text-gray-500 uppercase">Preferred Sector</label>
                        <select
                          id="track"
                          name="track"
                          required
                          value={formData.track}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-squid-pink focus:outline-none focus:ring-1 focus:ring-squid-pink transition-all font-code text-sm appearance-none"
                        >
                          <option value="" className="bg-[#0a0a0a]">SELECT A SECTOR</option>
                          <option value="ai" className="bg-[#0a0a0a]">Artificial Intelligence</option>
                          <option value="blockchain" className="bg-[#0a0a0a]">Blockchain Revolution</option>
                          <option value="cybersecurity" className="bg-[#0a0a0a]">Cybersecurity Defense</option>
                          <option value="ar" className="bg-[#0a0a0a]">Augmented Reality</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="github" className="text-[10px] font-cyber tracking-widest text-gray-500 uppercase">Neural Archive (GitHub)</label>
                        <input
                          type="url"
                          id="github"
                          name="github"
                          placeholder="GITHUB.COM/PROFILE"
                          value={formData.github}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-squid-pink focus:outline-none focus:ring-1 focus:ring-squid-pink transition-all font-code text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full relative overflow-hidden group/btn bg-squid-pink py-4 rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,0,91,0.5)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="absolute inset-0 w-full h-full bg-white/10 transform -skew-x-12 -translate-x-full group-hover/btn:animate-[shine_1.5s_ease-in-out_infinite]"></span>
                      <span className="relative z-10 font-cyber text-lg md:text-xl text-[#0a0a0a] tracking-[0.2em] uppercase font-bold">
                        {submitting ? 'PROCESSING...' : 'INITIALIZE REGISTRATION'}
                      </span>
                    </button>
                    <p className="text-center text-[10px] text-gray-600 mt-4 font-code uppercase tracking-widest">By clicking initialize, you accept all rules of the game.</p>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </MainLayout>
  );
};

export default Register;
