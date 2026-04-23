'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, MapPin, Sparkles, Cpu } from 'lucide-react';
import { personalInfo, education, achievements, services } from '@/lib/data';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <section id="about" className="relative py-20 bg-cyber-dark overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px]" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-orbitron font-bold mb-4">
              <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Left Column - Bio */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="bg-cyber-light/30 backdrop-blur-sm border border-neon-cyan/20 rounded-2xl p-8 hover:border-neon-cyan/40 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <Cpu className="text-neon-cyan" size={28} />
                  <h3 className="text-2xl font-orbitron font-bold text-white">Who Am I?</h3>
                </div>
                <p className="text-gray-300 leading-relaxed font-rajdhani text-lg">
                  {personalInfo.bio}
                </p>

                <div className="mt-6 flex items-center gap-2 text-neon-purple">
                  <MapPin size={20} />
                  <span className="font-rajdhani text-lg">{personalInfo.location}</span>
                </div>
              </div>

              {/* Education Cards */}
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="bg-cyber-light/30 backdrop-blur-sm border border-neon-purple/20 rounded-xl p-6 hover:border-neon-purple/40 transition-all duration-300 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-neon-purple/10 rounded-lg group-hover:bg-neon-purple/20 transition-colors">
                        <GraduationCap className="text-neon-purple" size={24} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-orbitron font-bold text-white mb-1">
                          {edu.degree}
                        </h4>
                        <p className="text-neon-cyan font-rajdhani mb-2">
                          {edu.institution} | {edu.period}
                        </p>
                        <p className="text-gray-400 font-rajdhani">
                          {edu.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Column - Services & Achievements */}
            <motion.div variants={itemVariants} className="space-y-6">
              {/* Services Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, rotateZ: 2 }}
                    className="bg-cyber-light/30 backdrop-blur-sm border border-neon-cyan/20 rounded-xl p-6 hover:border-neon-cyan/40 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <h4 className="text-lg font-orbitron font-bold text-white mb-2">
                      {service.title}
                    </h4>
                    <p className="text-gray-400 text-sm font-rajdhani">
                      {service.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Achievements */}
              <div className="bg-gradient-to-br from-neon-purple/10 to-neon-cyan/10 backdrop-blur-sm border border-neon-purple/30 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Sparkles className="text-neon-purple" size={28} />
                  <h3 className="text-2xl font-orbitron font-bold text-white">Highlights</h3>
                </div>
                <ul className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                      className="flex items-start gap-3 text-gray-300 font-rajdhani text-lg"
                    >
                      <span className="text-2xl">{achievement.split(' ')[0]}</span>
                      <span>{achievement.split(' ').slice(1).join(' ')}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: 'Projects', value: '10+', icon: '🚀' },
              { label: 'Technologies', value: '12+', icon: '💻' },
              { label: 'Experience', value: 'Growing', icon: '📈' },
              { label: 'Passion', value: '100%', icon: '❤️' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-cyber-light/30 backdrop-blur-sm border border-neon-cyan/20 rounded-xl p-6 text-center hover:border-neon-purple/40 transition-all duration-300"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 font-rajdhani uppercase text-sm tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
