'use client';

import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiMail, FiMessageCircle } from 'react-icons/fi';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { personalInfo, socialLinks } from '@/lib/data';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-cyber-darker via-cyber-dark to-cyber-darker">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Glowing Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-neon-cyan/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '1s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Greeting */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan text-sm font-rajdhani uppercase tracking-wider">
              Welcome to my Portfolio
            </span>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            variants={itemVariants}
            className="mb-8 flex justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64"
            >
              {/* Animated Neon Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-cyan p-[3px]"
              >
                <div className="w-full h-full rounded-full bg-cyber-dark" />
              </motion.div>

              {/* Glowing Effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple blur-xl opacity-50 animate-pulse-slow" />

              {/* Profile Image */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-neon-cyan/20 shadow-[0_0_30px_rgba(0,240,255,0.5)]">
                <Image
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Name with Glow Effect */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-orbitron font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-cyan bg-clip-text text-transparent animate-glow">
              {personalInfo.name}
            </span>
          </motion.h1>

          {/* Typing Animation */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="text-2xl sm:text-3xl md:text-4xl font-rajdhani font-semibold text-gray-300 min-h-[3rem]">
              <TypeAnimation
                sequence={[
                  'AI Agent Developer',
                  2000,
                  'Robotic AI Engineering Student',
                  2000,
                  'Building Digital FTEs with Claude Code',
                  2000,
                  'AI & Machine Learning Enthusiast',
                  2000,
                  'Panaversity AI Agent Factory Student',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan"
              />
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-12 font-rajdhani"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.button
              onClick={() => scrollToSection('projects')}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 240, 255, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-purple text-white rounded-full font-rajdhani font-bold text-lg uppercase tracking-wider shadow-lg shadow-neon-cyan/30 hover:shadow-neon-cyan/50 transition-all duration-300"
            >
              View My Work
            </motion.button>

            <motion.button
              onClick={() => scrollToSection('contact')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-neon-purple text-neon-purple rounded-full font-rajdhani font-bold text-lg uppercase tracking-wider hover:bg-neon-purple/10 transition-all duration-300"
            >
              Get In Touch
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center items-center gap-6 mb-12"
          >
            <motion.a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color: '#00f0ff' }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-neon-cyan transition-colors duration-300"
              aria-label="GitHub"
            >
              <FiGithub size={28} />
            </motion.a>

            <motion.a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color: '#00f0ff' }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-neon-cyan transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={28} />
            </motion.a>

            <motion.a
              href={socialLinks.email}
              whileHover={{ scale: 1.2, color: '#bf00ff' }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-neon-purple transition-colors duration-300"
              aria-label="Email"
            >
              <FiMail size={28} />
            </motion.a>

            <motion.a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color: '#bf00ff' }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-neon-purple transition-colors duration-300"
              aria-label="WhatsApp"
            >
              <FiMessageCircle size={28} />
            </motion.a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center"
          >
            <span className="text-gray-500 text-sm font-rajdhani uppercase tracking-wider mb-2">
              Scroll Down
            </span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="cursor-pointer"
              onClick={() => scrollToSection('about')}
            >
              <ChevronDown className="text-neon-cyan" size={32} />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 w-20 h-20 border border-neon-cyan/20 rounded-lg rotate-45 hidden lg:block"
      />

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-20 w-16 h-16 border border-neon-purple/20 rounded-full hidden lg:block"
      />
    </section>
  );
};

export default Hero;
