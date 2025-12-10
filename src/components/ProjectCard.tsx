import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight  } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      custom={index}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      <div className="relative">
        {/* Image with overlay */}
        <div className="h-48 overflow-hidden">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        
        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-4 right-4">
            <span className="bg-accent-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              Featured
            </span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        {/* Title and description */}
        <Link to={`/projects/${project.id}`}>
          <h3 className="text-xl font-semibold text-primary-800 mb-2 hover:text-accent-600 transition-colors">
            {project.title}
          </h3>
        </Link>
        <p className="text-primary-600 mb-4 line-clamp-3">
          {project.description}
        </p>
        
        {/* Technologies */}
        <div className="mb-4 flex flex-wrap gap-2">
          {project.technologies.map((tech, i) => (
            <span
              key={i}
              className="text-xs font-medium bg-primary-100 text-primary-700 px-2.5 py-1 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
        
        {/* Links */}
        <div className="flex space-x-4 mt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              // rel="noopener noreferrer"
              className="flex items-center text-sm font-medium text-accent-600 hover:text-accent-800 transition-colors"
            >
              <ExternalLink size={16} className="mr-1" />
              Live Demo
            </a>
          )}



          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-sm font-medium text-accent-600 hover:text-accent-800 transition-colors"
            >
              <ArrowUpRight size={16} className="mr-1" />
              Live Version
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-sm font-medium text-primary-600 hover:text-primary-800 transition-colors"
            >
              <Github size={16} className="mr-1" />
              Code
            </a>
          )}
          <Link
            to={`/projects/${project.id}`}
            className="ml-auto text-sm font-medium text-primary-600 hover:text-accent-600 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;