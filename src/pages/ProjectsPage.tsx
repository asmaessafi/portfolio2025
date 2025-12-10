import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import ProjectCard from '../components/ProjectCard';
import { useProjects } from '../contexts/ProjectsContext';

const ProjectsPage: React.FC = () => {
  const { projects, loading } = useProjects();
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [activeFilter, setActiveFilter] = useState('all');
  
  // Extract unique technologies from all projects
  const allTechnologies = [...new Set(projects.flatMap(project => project.technologies))];
  
  const filters = [
    { id: 'all', name: 'All Projects' },
    { id: 'featured', name: 'Featured' },
    ...allTechnologies.map(tech => ({ id: tech.toLowerCase(), name: tech })),
  ];
  
  useEffect(() => {
    if (activeFilter === 'all') {
      setFilteredProjects(projects);
    } else if (activeFilter === 'featured') {
      setFilteredProjects(projects.filter(project => project.featured));
    } else {
      setFilteredProjects(
        projects.filter(project => 
          project.technologies.some(tech => tech.toLowerCase() === activeFilter)
        )
      );
    }
  }, [activeFilter, projects]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <>
      <SEO
        title="Projects"
        description="Explore my portfolio of web development projects, including websites, web applications, and more."
        keywords={['projects', 'portfolio', 'web development', 'case studies']}
        ogUrl="/projects"
      />
      
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-primary-900 mb-4 my-8">My Projects</h1>
          <p className="text-lg text-primary-700 max-w-3xl">
            Explore my latest work. Each project represents a unique challenge and showcases different aspects of my skills and expertise.
          </p>
        </motion.div>
        
        {/* Filter buttons */}
        <div className="mb-10 overflow-x-auto pb-2">
          <div className="flex space-x-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeFilter === filter.id
                    ? 'bg-accent-600 text-white'
                    : 'bg-white text-primary-700 hover:bg-primary-100'
                }`}
              >
                {filter.name}
              </button>
            ))}
          </div>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent-600"></div>
          </div>
        ) : filteredProjects.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <h3 className="text-xl font-semibold text-primary-800 mb-2">No projects found</h3>
            <p className="text-primary-600">
              No projects match the selected filter. Try selecting a different filter.
            </p>
          </motion.div>
        )}
      </div>
    </>
  );
};

export default ProjectsPage;