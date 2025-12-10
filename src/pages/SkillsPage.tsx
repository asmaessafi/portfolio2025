import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import SkillBar from '../components/SkillBar';
import { Skill } from '../types';

const SkillsPage: React.FC = () => {
  const skillCategories = [
    {
      name: 'Frontend Development',
      description: 'Building responsive and interactive user interfaces',
      icon: '🎨',
      skills: [
        { id: '1', name: 'React', category: 'frontend', level: 5 },
        { id: '2', name: 'HTML5 & CSS3', category: 'frontend', level: 5 },
        { id: '3', name: 'JavaScript (ES6+)', category: 'frontend', level: 5 },
        { id: '4', name: 'TypeScript', category: 'frontend', level: 4 },
        { id: '5', name: 'Tailwind CSS', category: 'frontend', level: 5 },
        { id: '6', name: 'Redux', category: 'frontend', level: 4 },
        { id: '7', name: 'Next.js', category: 'frontend', level: 4 },
      ],
    },
    {
      name: 'Backend Development',
      description: 'Creating robust server-side applications and APIs',
      icon: '⚙️',
      skills: [
        { id: '8', name: 'Node.js', category: 'backend', level: 4 },
        { id: '9', name: 'Express.js', category: 'backend', level: 4 },
        { id: '10', name: 'MongoDB', category: 'backend', level: 4 },
        { id: '11', name: 'RESTful API Design', category: 'backend', level: 5 },
        { id: '12', name: 'Authentication & Security', category: 'backend', level: 4 },
      ],
    },
    {
      name: 'Design',
      description: 'Creating beautiful and functional user experiences',
      icon: '🎭',
      skills: [
        { id: '13', name: 'UI/UX Design', category: 'design', level: 4 },
        { id: '14', name: 'Responsive Design', category: 'design', level: 5 },
      ],
    },
    {
      name: 'Tools & Methodologies',
      description: 'Supporting the development process with essential tools',
      icon: '🔧',
      skills: [
        { id: '15', name: 'Git & GitHub', category: 'tools', level: 5 },
        { id: '16', name: 'Agile Development', category: 'tools', level: 4 },
        { id: '17', name: 'Testing (Jest, React Testing Library)', category: 'tools', level: 4 },
        { id: '18', name: 'CI/CD', category: 'tools', level: 3 },
      ],
    },
    {
      name: 'Productivity Tools',
      description: 'Streamlining daily workflows with versatile office applications',
      icon: '🧩',
      skills: [
        { id: '19', name: 'Microsoft Word', category: 'Productivity Tools', level: 5 },
        { id: '20', name: 'Microsoft Excel', category: 'Productivity Tools', level: 4 },
        { id: '21', name: 'Microsoft PowerPoint', category: 'Productivity Tools', level: 5 },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Skills"
        description="Explore my technical skills and expertise in web development, including frontend, backend, design, and more."
        keywords={['skills', 'expertise', 'web development', 'frontend', 'backend', 'design']}
        ogUrl="/skills"
      />
      
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-primary-900 mb-4 my-8">My Skills & Expertise</h1>
          <p className="text-lg text-primary-700 max-w-3xl">
            I've developed a diverse set of skills throughout my career. Here's an overview of my technical expertise
            and proficiency in various areas of web development.
          </p>
        </motion.div>
        
        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.section
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="bg-white rounded-xl shadow-md p-6 md:p-8"
            >
              <div className="flex items-center mb-6">
                <span className="text-3xl mr-3" aria-hidden="true">
                  {category.icon}
                </span>
                <div>
                  <h2 className="text-2xl font-bold text-primary-800">{category.name}</h2>
                  <p className="text-primary-600">{category.description}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {category.skills.map((skill, index) => (
                  <SkillBar key={skill.id} skill={skill as Skill} index={index} />
                ))}
              </div>
            </motion.section>
          ))}
        </div>
        
        {/* Learning & Goals Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl shadow-md p-6 md:p-8"
        >
          <h2 className="text-2xl font-bold text-primary-800 mb-4">Currently Learning</h2>
          <p className="text-primary-700 mb-6">
            I believe in continuous learning and staying up-to-date with the latest technologies.
            Here are some areas I'm currently focusing on:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-primary-800 mb-2">Web 3.0 Technologies</h3>
              <p className="text-primary-600">
                Exploring blockchain, smart contracts, and decentralized applications.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-primary-800 mb-2">Advanced Animation</h3>
              <p className="text-primary-600">
                Mastering complex animations and micro-interactions for enhanced UX.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-primary-800 mb-2">AI Integration</h3>
              <p className="text-primary-600">
                Implementing AI capabilities into web applications for smarter experiences.
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </>
  );
};

export default SkillsPage;