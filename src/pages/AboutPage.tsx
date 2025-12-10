import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { Calendar, Map, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Profile from '../assets/img/asma.jpg';


const AboutPage: React.FC = () => {
  const experiences = [
    {
      id: 1,
      title: 'Freelance Web Developer',
      company: 'Freelance',
      period: 'mai 2025 - Present',
      description: 'Building responsive and scalable web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js) and Next.js.. Open to front-end and full-stack projects, collaborating with clients to craft modern, user-friendly digital solutions.',
    }
  ];

  const education = [
    {
      id: 1,
      degree: 'Full-Stack MERN Bootcamp',
      institution: 'GoMyCode',
      period: '2024 - 2025',
      description: 'Mastered MongoDB, Express.js, React.js, Node.js, plus advanced Next.js techniques for scalable web applications.',
    }
   
  ];

  return (
    <>
      <SEO
        title="About Me"
        description="Learn more about my background, experience, and journey as a web developer."
        keywords={['about me', 'developer background', 'work experience', 'education']}
        ogUrl="/about"
      />

      <div className="max-w-4xl mx-auto">
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold text-primary-900 mb-6">About Me</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-1">
                <div className="rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Profile}
                    alt="Profile"
                    className="w-full h-auto object-cover"
                  />
                </div>
                
                <div className="bg-white rounded-xl shadow-md p-6 mt-6">
                  <h3 className="text-lg font-semibold text-primary-800 mb-4">Quick Info</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center text-primary-700">
                      <Map size={18} className="mr-2 text-accent-600" />
                      Tunisia, Nabeul
                    </li>
                    <li className="flex items-center text-primary-700">
                      <Mail size={18} className="mr-2 text-accent-600" />
                      <a href="mailto:asmaessafi137@gmail.com" className="hover:text-accent-600 transition-colors">
                        asmaessafi137@gmail.com
                      </a>
                    </li>
                    <li className="flex items-center text-primary-700">
                      <Calendar size={18} className="mr-2 text-accent-600" />
                      Available for new projects
                    </li>
                  </ul>
                  
                  <div className="mt-6">
                    <a
                      href="https://flowcv.com/resume/1j37uwhopbdj"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full py-2 px-4 bg-primary-100 hover:bg-primary-200 text-primary-800 font-medium rounded-lg text-center transition-colors"
                    >
                      View Resume
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="md:col-span-2">
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
                  <h2 className="text-2xl font-semibold text-primary-800 mb-4">My Journey</h2>
                  <p className="text-primary-700 mb-4">
                    I’m Asma, a Full-Stack MERN Developer focused on building fast, scalable, and user-centered web applications.
                     Proficient in React, Node.js, Express, MongoDB, TypeScript, and modern tooling (Vite, Tailwind CSS, Redux Toolkit),
                     I deliver end-to-end solutions—from secure RESTful APIs and database architecture to pixel-perfect, responsive frontends.
                  </p>
                  <p className="text-primary-700 mb-4">
                    My approach combines clean code, performance optimization, and attention to detail with a commitment to writing maintainable,
                     production-ready systems. Currently expanding my expertise in real-time features, advanced state management, and cloud deployment 
                     while continuously integrating the latest industry best practices.
                  </p>
                  <p className="text-primary-700">
                  Outside work, I train MMA, which sharpens the same discipline and focus I apply to every line of code. </p>
                  
                  <div className="mt-8">
                    <h3 className="text-xl font-semibold text-primary-800 mb-3">What I Believe In</h3>
                    <ul className="space-y-2 text-primary-700">
                      <li className="flex items-start">
                        <span className="inline-flex items-center justify-center w-6 h-6 bg-accent-100 text-accent-700 rounded-full mr-3 mt-0.5">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <span>Clean, maintainable code that stands the test of time</span>
                      </li>
                      <li className="flex items-start">
                        <span className="inline-flex items-center justify-center w-6 h-6 bg-accent-100 text-accent-700 rounded-full mr-3 mt-0.5">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <span>User-centered design that prioritizes experience</span>
                      </li>
                      <li className="flex items-start">
                        <span className="inline-flex items-center justify-center w-6 h-6 bg-accent-100 text-accent-700 rounded-full mr-3 mt-0.5">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <span>Continuous learning and adapting to new technologies</span>
                      </li>
                      <li className="flex items-start">
                        <span className="inline-flex items-center justify-center w-6 h-6 bg-accent-100 text-accent-700 rounded-full mr-3 mt-0.5">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <span>Accessible and inclusive digital products for everyone</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-primary-900 mb-8">Professional Experience</h2>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-md p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-primary-800">{exp.title}</h3>
                      <p className="text-accent-600">{exp.company}</p>
                    </div>
                    <div className="text-primary-500 text-sm mt-2 sm:mt-0">{exp.period}</div>
                  </div>
                  <p className="text-primary-700">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-primary-900 mb-8">Education</h2>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-md p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-primary-800">{edu.degree}</h3>
                      <p className="text-accent-600">{edu.institution}</p>
                    </div>
                    <div className="text-primary-500 text-sm mt-2 sm:mt-0">{edu.period}</div>
                  </div>
                  <p className="text-primary-700">{edu.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-accent-600 to-accent-700 rounded-2xl p-8 text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Interested in working together?</h2>
            <p className="text-white text-opacity-90 max-w-2xl mx-auto mb-8">
              I'm always looking for new and exciting projects. Let's discuss how we can collaborate to bring your ideas to life.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-white text-accent-700 font-medium rounded-lg transition-colors hover:bg-primary-50"
            >
              Get in Touch
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </motion.div>
        </section>
      </div>
    </>
  );
};

export default AboutPage;