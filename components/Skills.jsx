'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { skills } from '@/lib/data';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const categoryVariants = {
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
    <section id="skills" className="relative py-20 bg-gradient-to-b from-cyber-dark via-cyber-darker to-cyber-dark overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[120px]" />
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-neon-purple/10 rounded-full blur-[120px]" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={categoryVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-orbitron font-bold mb-4">
              <span className="bg-gradient-to-r from-neon-purple to-neon-cyan bg-clip-text text-transparent">
                Technical Skills
              </span>
            </h2>
            <p className="text-gray-400 font-rajdhani text-lg max-w-2xl mx-auto mb-6">
              Constantly learning and evolving in the world of AI and Robotics
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto rounded-full" />
          </motion.div>

          {/* Skills Categories */}
          <div className="space-y-12">
            {skills.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                variants={categoryVariants}
                className="bg-cyber-light/20 backdrop-blur-sm border border-neon-cyan/20 rounded-2xl p-8 hover:border-neon-purple/40 transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-lg flex items-center justify-center">
                    <span className="text-2xl font-orbitron font-bold text-white">
                      {categoryIndex + 1}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-orbitron font-bold text-white">
                    {category.category}
                  </h3>
                </div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  {category.items.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                      onMouseEnter={() => setHoveredSkill(`${categoryIndex}-${skillIndex}`)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className="group"
                    >
                      {/* Skill Name and Icon */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl group-hover:scale-125 transition-transform duration-300">
                            {skill.icon}
                          </span>
                          <span className="text-lg font-rajdhani font-semibold text-white">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-neon-cyan font-orbitron font-bold">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress Bar Background */}
                      <div className="relative h-3 bg-cyber-darker rounded-full overflow-hidden border border-neon-cyan/20">
                        {/* Animated Progress Fill */}
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{
                            duration: 1.5,
                            delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3,
                            ease: "easeOut"
                          }}
                          className="relative h-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-cyan rounded-full"
                          style={{
                            boxShadow: hoveredSkill === `${categoryIndex}-${skillIndex}`
                              ? '0 0 20px rgba(0, 240, 255, 0.6)'
                              : '0 0 10px rgba(0, 240, 255, 0.3)',
                          }}
                        >
                          {/* Glowing Effect */}
                          <motion.div
                            animate={{
                              x: ['-100%', '200%'],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          />
                        </motion.div>

                        {/* Animated Dots */}
                        {hoveredSkill === `${categoryIndex}-${skillIndex}` && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 flex items-center justify-end pr-1"
                          >
                            <motion.div
                              animate={{ scale: [1, 1.5, 1] }}
                              transition={{ duration: 1, repeat: Infinity }}
                              className="w-2 h-2 bg-white rounded-full"
                            />
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            variants={categoryVariants}
            className="mt-12 text-center"
          >
            <div className="inline-block bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 border border-neon-purple/30 rounded-2xl p-8">
              <h4 className="text-xl font-orbitron font-bold text-white mb-3">
                Always Learning & Growing
              </h4>
              <p className="text-gray-400 font-rajdhani text-lg max-w-2xl">
                Continuously expanding my skill set in AI, Machine Learning, and Robotics.
                Currently exploring advanced concepts in deep learning, computer vision, and autonomous systems.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Decorative Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 right-10 w-16 h-16 border-2 border-neon-cyan/20 rounded-lg hidden lg:block"
      />

      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 left-10 w-20 h-20 border-2 border-neon-purple/20 rounded-full hidden lg:block"
      />
    </section>
  );
};

export default Skills;
