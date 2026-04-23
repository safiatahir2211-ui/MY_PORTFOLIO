'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi';
import { projects } from '@/lib/data';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState('all');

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

  const filteredProjects = filter === 'all'
    ? projects
    : filter === 'featured'
    ? projects.filter(p => p.featured)
    : projects;

  return (
    <section id="projects" className="relative py-20 bg-cyber-dark overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-neon-cyan/10 rounded-full blur-[120px]" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-orbitron font-bold mb-4">
              <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
            <p className="text-gray-400 font-rajdhani text-lg max-w-2xl mx-auto mb-6">
              Exploring the intersection of AI, Robotics, and Innovation
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
          </motion.div>

          {/* Filter Buttons */}
          <motion.div variants={itemVariants} className="flex justify-center gap-4 mb-12 flex-wrap">
            {['all', 'featured'].map((filterType) => (
              <motion.button
                key={filterType}
                onClick={() => setFilter(filterType)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-full font-rajdhani font-semibold uppercase tracking-wider text-sm transition-all duration-300 ${
                  filter === filterType
                    ? 'bg-gradient-to-r from-neon-cyan to-neon-purple text-white shadow-lg shadow-neon-cyan/30'
                    : 'border-2 border-neon-cyan/30 text-gray-400 hover:border-neon-cyan hover:text-neon-cyan'
                }`}
              >
                {filterType === 'all' ? 'All Projects' : 'Featured'}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group relative bg-cyber-light/30 backdrop-blur-sm border border-neon-cyan/20 rounded-2xl overflow-hidden hover:border-neon-purple/50 transition-all duration-300"
              >
                {/* Project Image/Placeholder */}
                <div className="relative h-64 bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FiCode className="text-neon-cyan/30 group-hover:text-neon-cyan/50 transition-colors" size={80} />
                  </div>

                  {/* Overlay on Hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-cyber-dark via-cyber-dark/80 to-transparent flex items-center justify-center gap-4"
                  >
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 bg-neon-cyan/20 backdrop-blur-sm border border-neon-cyan rounded-full hover:bg-neon-cyan hover:text-cyber-dark transition-all duration-300"
                        aria-label="View GitHub Repository"
                      >
                        <FiGithub size={24} />
                      </motion.a>
                    )}
                    {project.demo && (
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 bg-neon-purple/20 backdrop-blur-sm border border-neon-purple rounded-full hover:bg-neon-purple hover:text-white transition-all duration-300"
                        aria-label="View Live Demo"
                      >
                        <FiExternalLink size={24} />
                      </motion.a>
                    )}
                  </motion.div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-neon-purple/90 backdrop-blur-sm rounded-full text-white text-xs font-rajdhani font-bold uppercase tracking-wider">
                      Featured
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-orbitron font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 font-rajdhani text-base mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/30 rounded-full text-neon-cyan text-xs font-rajdhani uppercase tracking-wider"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Animated Border Effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: 'linear-gradient(90deg, #00f0ff, #bf00ff, #00f0ff)',
                    backgroundSize: '200% 200%',
                  }}
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  <div className="absolute inset-[2px] bg-cyber-light/30 backdrop-blur-sm rounded-2xl" />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <div className="inline-block bg-gradient-to-r from-neon-purple/10 to-neon-cyan/10 border border-neon-cyan/30 rounded-2xl p-8">
              <h4 className="text-2xl font-orbitron font-bold text-white mb-4">
                Want to See More?
              </h4>
              <p className="text-gray-400 font-rajdhani text-lg mb-6">
                Check out my GitHub for more projects and contributions
              </p>
              <motion.a
                href="https://github.com/safiatahir2211-ui"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 240, 255, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-purple text-white rounded-full font-rajdhani font-bold text-lg uppercase tracking-wider shadow-lg shadow-neon-cyan/30 hover:shadow-neon-cyan/50 transition-all duration-300"
              >
                <FiGithub size={24} />
                Visit GitHub Profile
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Decorative Elements */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-40 left-10 w-12 h-12 border-2 border-neon-purple/20 rounded-lg hidden lg:block"
      />
    </section>
  );
};

export default Projects;
