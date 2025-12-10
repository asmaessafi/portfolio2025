import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin } from 'lucide-react';
import SEO from '../components/SEO';
import { useProjects } from '../contexts/ProjectsContext';
import ProjectCard from '../components/ProjectCard';
import Profile from '../assets/img/asma.jpg';

const HomePage: React.FC = () => {
  const { projects, loading } = useProjects();
  const featuredProjects = projects.filter(project => project.featured).slice(0, 3);
  
  const socialLinks = [
    { icon: <Github size={24} />, href: 'https://github.com/asmaessafi', label: 'GitHub' },
    { icon: <Linkedin size={24} />, href: 'https://linkedin.com/in/asma-essafi-a60a43331/', label: 'LinkedIn' }
    ];

  return (
    <>
      <SEO 
        title="Home" 
        description="Welcome to my portfolio - I'm a passionate web developer specializing in creating modern, user-friendly applications."
        ogUrl="/"
      />
      
      {/* Hero Section */}
      <section className="pt-16 md:pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-900 leading-tight">
                Hi, I'm <span className="text-accent-600">ASMA ESSAFI</span>
                <br />
                Web Developer & Designer
              </h1>
              <p className="text-lg text-primary-700 max-w-2xl">
                I create elegant, responsive, and user-friendly web applications using modern technologies. 
                With a focus on both functionality and aesthetics, I deliver solutions that make an impact.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/projects"
                  className="px-6 py-3 bg-accent-600 hover:bg-accent-700 text-white font-medium rounded-lg transition-colors flex items-center"
                >
                  View My Work
                  <ArrowRight size={18} className="ml-2" />
                </Link>
                <Link 
                  to="/contact"
                  className="px-6 py-3 bg-white hover:bg-primary-50 text-primary-800 font-medium rounded-lg border border-primary-300 transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
              
              <div className="flex space-x-4 pt-2">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-700 hover:text-accent-600 transition-colors"
                    aria-label={link.label}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="relative">
              <div className="w-full h-[500px] rounded-2xl overflow-hidden">
                <img 
                  src={Profile}
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent-500 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob"></div>
              <div className="absolute -top-6 -right-6 w-48 h-48 bg-primary-500 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob animation-delay-2000"></div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Featured Projects Section */}
      <section className="py-16 bg-white rounded-2xl shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">Featured Projects</h2>
            <p className="text-primary-600 max-w-2xl mx-auto">
              Here are some of my recent projects that showcase my skills and passion for creating exceptional web applications.
            </p>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link
              to="/projects"
              className="inline-flex items-center px-6 py-3 bg-primary-100 hover:bg-primary-200 text-primary-800 font-medium rounded-lg transition-colors"
            >
              View All Projects
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
      
      {/* About/Skills Quick Section */}
      <section className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-md p-8"
          >
            <h3 className="text-2xl font-bold text-primary-800 mb-4">About Me</h3>
            <p className="text-primary-700 mb-6">I am a dedicated web developer specializing in the MERN stack,
               with a strong focus on building responsive, user‑friendly applications. 
               Leveraging my background in design and keen attention to detail, 
               I combine technical expertise with creative vision to deliver solutions that are both functional and visually compelling.
            </p>
            <Link
              to="/about"
              className="flex items-center text-accent-600 hover:text-accent-800 font-medium transition-colors"
            >
              Learn more about me
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-md p-8"
          >
            <h3 className="text-2xl font-bold text-primary-800 mb-4">My Expertise</h3>
            <ul className="space-y-3 text-primary-700">
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-accent-100 text-accent-700 rounded-full mr-3">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                Frontend Development (React, Next.js, Tailwind CSS)
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-accent-100 text-accent-700 rounded-full mr-3">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                Backend Development (Node.js, Express, MongoDB)
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-accent-100 text-accent-700 rounded-full mr-3">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                Responsive UI/UX Design
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-accent-100 text-accent-700 rounded-full mr-3">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                API Development and Integration
              </li>
            </ul>
            <Link
              to="/skills"
              className="flex items-center text-accent-600 hover:text-accent-800 font-medium transition-colors mt-6"
            >
              View all my skills
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-primary-800 to-primary-900 rounded-2xl p-8 md:p-12 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to Work Together?</h2>
          <p className="text-primary-200 max-w-2xl mx-auto mb-8">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-6 py-3 bg-accent-600 hover:bg-accent-700 text-white font-medium rounded-lg transition-colors"
          >
            Let's Connect
            <ArrowRight size={18} className="ml-2" />
          </Link>
        </motion.div>
      </section>
    </>
  );
};

export default HomePage;