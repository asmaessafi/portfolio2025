import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import ContactForm from '../components/ContactForm';
import { Github, Linkedin, Instagram, MapPin, Mail, Phone } from 'lucide-react';

const ContactPage: React.FC = () => {
  const socialLinks = [
    { 
      icon: <Github size={24} />, 
      href: 'https://github.com/asmaessafi', 
      label: 'GitHub',
      color: 'hover:text-gray-800' 
    },
    { 
      icon: <Linkedin size={24} />, 
      href: 'https://www.linkedin.com/in/asma-essafi-a60a43331/', 
      label: 'LinkedIn',
      color: 'hover:text-blue-700' 
    },
    { 
      icon: <Instagram size={24} />, 
      href: 'https://www.instagram.com/369asma137/', 
      label: 'Instagram',
      color: 'hover:text-blue-400' 
    },
  ];

  const contactInfo = [
    {
      icon: <Mail size={24} className="text-accent-600" />,
      title: 'Email',
      value: 'asmaessafi137@gmail.com',
      link: 'mailto:asmaessafi137@gmail.com',
    },
    {
      icon: <Phone size={24} className="text-accent-600" />,
      title: 'Phone',
      value: '+216 29 551 459',
      link: 'tel:+21629551459',
    },
    {
      icon: <MapPin size={24} className="text-accent-600" />,
      title: 'Location',
      value: 'Tunis, Tunisia',
      link: null,
    },
  ];

  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with me regarding collaboration, projects, or any questions you might have."
        keywords={['contact', 'get in touch', 'hire me', 'freelance']}
        ogUrl="/contact"
      />
      
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-primary-900 mb-4 my-8">Let's Connect</h1>
          <p className="text-lg text-primary-700 max-w-3xl">
            Have a project in mind or want to discuss a potential collaboration? 
            I'd love to hear from you. Fill out the form below or reach out directly through any of the provided contact methods.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
          
          <div className="lg:col-span-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h3 className="text-xl font-semibold text-primary-800 mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="mt-1 mr-4">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-primary-500">{item.title}</h4>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-primary-800 hover:text-accent-600 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-primary-800">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h3 className="text-xl font-semibold text-primary-800 mb-6">Connect on Social Media</h3>
              
              <div className="space-y-4">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-primary-700 hover:text-accent-600 transition-colors"
                  >
                    <span className="mr-4">{link.icon}</span>
                    <span className="font-medium">{link.label}</span>
                  </a>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-gradient-to-br from-primary-800 to-primary-900 rounded-xl shadow-md p-6 text-white"
            >
              <h3 className="text-xl font-semibold mb-4">Availability</h3>
              <p className="text-primary-200 mb-3">
                Currently available for freelance projects and full-time opportunities.
              </p>
              <p className="text-primary-200">
                Response time: <span className="text-white font-medium">Within 24 hours</span>
              </p>
            </motion.div>
          </div>
        </div>
        
        {/* FAQ Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-primary-900 mb-8">Frequently Asked Questions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-primary-800 mb-3">What services do you offer?</h3>
              <p className="text-primary-700">
                I specialize in full-stack web development, including frontend and backend development, 
                responsive design, API integration, and content management systems.
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-primary-800 mb-3">What is your typical project timeline?</h3>
              <p className="text-primary-700">
                Project timelines vary based on complexity and scope. A simple website might take 2-3 weeks, 
                while a complex web application could take 2-3 months. I'll provide a detailed timeline during our initial consultation.
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-primary-800 mb-3">Do you offer maintenance services?</h3>
              <p className="text-primary-700">
                Yes, I offer ongoing maintenance and support services to ensure your website or application 
                remains up-to-date, secure, and functioning optimally.
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-primary-800 mb-3">How do you handle project revisions?</h3>
              <p className="text-primary-700">
                My process includes regular check-ins and feedback sessions. I typically include up to 
                three rounds of revisions in my project quotes to ensure your complete satisfaction.
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </>
  );
};

export default ContactPage;