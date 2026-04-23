'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa';
import { personalInfo, socialLinks, formspreeConfig } from '@/lib/data';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeConfig.formId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Message sent successfully! I will get back to you soon.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please try again or contact me directly via email.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <FiMail size={24} />,
      label: 'Email',
      value: personalInfo.email,
      link: `mailto:${personalInfo.email}`,
      color: 'neon-cyan',
    },
    {
      icon: <FiPhone size={24} />,
      label: 'WhatsApp',
      value: personalInfo.whatsapp,
      link: socialLinks.whatsapp,
      color: 'neon-purple',
    },
    {
      icon: <FiMapPin size={24} />,
      label: 'Location',
      value: personalInfo.location,
      link: null,
      color: 'neon-cyan',
    },
  ];

  const socialMedia = [
    {
      icon: <FaGithub size={28} />,
      label: 'GitHub',
      link: socialLinks.github,
      color: 'hover:text-neon-cyan',
    },
    {
      icon: <FaLinkedin size={28} />,
      label: 'LinkedIn',
      link: socialLinks.linkedin,
      color: 'hover:text-neon-purple',
    },
    {
      icon: <FaWhatsapp size={28} />,
      label: 'WhatsApp',
      link: socialLinks.whatsapp,
      color: 'hover:text-neon-cyan',
    },
  ];

  return (
    <section id="contact" className="relative py-20 bg-gradient-to-b from-cyber-dark via-cyber-darker to-cyber-dark overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px]" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-orbitron font-bold mb-4">
              <span className="bg-gradient-to-r from-neon-purple to-neon-cyan bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h2>
            <p className="text-gray-400 font-rajdhani text-lg max-w-2xl mx-auto mb-6">
              Have a project in mind or want to collaborate? Let&apos;s connect!
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="bg-cyber-light/30 backdrop-blur-sm border border-neon-cyan/20 rounded-2xl p-8">
                <h3 className="text-2xl font-orbitron font-bold text-white mb-6">
                  Contact Information
                </h3>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ x: 10 }}
                      className="flex items-start gap-4 group"
                    >
                      <div className={`p-3 bg-${info.color}/10 border border-${info.color}/30 rounded-lg group-hover:bg-${info.color}/20 transition-all duration-300`}>
                        <span className={`text-${info.color}`}>{info.icon}</span>
                      </div>
                      <div>
                        <p className="text-gray-400 font-rajdhani text-sm uppercase tracking-wider mb-1">
                          {info.label}
                        </p>
                        {info.link ? (
                          <a
                            href={info.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white font-rajdhani text-lg hover:text-neon-cyan transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-white font-rajdhani text-lg">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-gradient-to-br from-neon-purple/10 to-neon-cyan/10 backdrop-blur-sm border border-neon-purple/30 rounded-2xl p-8">
                <h3 className="text-2xl font-orbitron font-bold text-white mb-6">
                  Connect With Me
                </h3>
                <div className="flex gap-4">
                  {socialMedia.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, y: -5 }}
                      whileTap={{ scale: 0.9 }}
                      className={`p-4 bg-cyber-light/50 border border-neon-cyan/20 rounded-lg text-gray-400 ${social.color} transition-all duration-300 hover:border-neon-cyan/50`}
                      aria-label={social.label}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Quick Info */}
              <div className="bg-cyber-light/30 backdrop-blur-sm border border-neon-purple/20 rounded-2xl p-8">
                <h4 className="text-xl font-orbitron font-bold text-white mb-4">
                  Quick Response
                </h4>
                <p className="text-gray-400 font-rajdhani text-base leading-relaxed">
                  I typically respond within 24-48 hours. For urgent inquiries, please reach out via WhatsApp.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <div className="bg-cyber-light/30 backdrop-blur-sm border border-neon-cyan/20 rounded-2xl p-8">
                <h3 className="text-2xl font-orbitron font-bold text-white mb-6">
                  Send a Message
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-300 font-rajdhani mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-cyber-darker border border-neon-cyan/30 rounded-lg text-white font-rajdhani focus:outline-none focus:border-neon-cyan transition-all duration-300"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-gray-300 font-rajdhani mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-cyber-darker border border-neon-cyan/30 rounded-lg text-white font-rajdhani focus:outline-none focus:border-neon-cyan transition-all duration-300"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-gray-300 font-rajdhani mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-cyber-darker border border-neon-cyan/30 rounded-lg text-white font-rajdhani focus:outline-none focus:border-neon-cyan transition-all duration-300"
                      placeholder="Project Inquiry"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-gray-300 font-rajdhani mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-3 bg-cyber-darker border border-neon-cyan/30 rounded-lg text-white font-rajdhani focus:outline-none focus:border-neon-cyan transition-all duration-300 resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  {status.message && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-lg ${
                        status.type === 'success'
                          ? 'bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan'
                          : 'bg-red-500/10 border border-red-500/30 text-red-400'
                      } font-rajdhani`}
                    >
                      {status.message}
                    </motion.div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-purple text-white rounded-lg font-rajdhani font-bold text-lg uppercase tracking-wider shadow-lg shadow-neon-cyan/30 hover:shadow-neon-cyan/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <FiSend size={20} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
