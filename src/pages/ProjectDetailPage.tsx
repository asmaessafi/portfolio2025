import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github, Calendar, Tag , ArrowUpRight  } from 'lucide-react';
import { useProjects } from '../contexts/ProjectsContext';
import SEO from '../components/SEO';
import { Project } from '../types';
import { useTranslation } from '../contexts/LanguageContext';

const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { projects } = useProjects();
  const [project, setProject] = useState<Project | null>(null);
  const navigate = useNavigate();
  const { t, lang } = useTranslation();
  
  useEffect(() => {
    const foundProject = projects.find(p => p.id === id);
    if (foundProject) {
      setProject(foundProject);
    } else if (projects.length > 0 && !foundProject) {
      navigate('/projects', { replace: true });
    }
  }, [id, projects, navigate]);
  
  if (!project) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent-600"></div>
      </div>
    );
  }
  
  // Format date
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US';
  const formattedDate = new Date(project.createdAt).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
  });
  
  return (
    <>
      <SEO
        title={project.title}
        description={project.description}
        keywords={[...project.technologies, 'project', 'portfolio']}
        ogImage={project.imageUrl}
        ogUrl={`/projects/${project.id}`}
      />
      
      <div className="max-w-4xl mx-auto my-6">
        <Link
          to="/projects"
          className="inline-flex items-center text-primary-700 hover:text-accent-600 transition-colors mb-8"
        >
          <ArrowLeft size={20} className="mr-2" />
          {t('projectDetail.back')}
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="h-80 overflow-hidden">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="p-8">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-primary-800 mb-4">{project.title}</h1>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-primary-600 mb-4">
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-1" />
                    {formattedDate}
                  </div>
                  {project.featured && (
                    <span className="bg-accent-100 text-accent-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                      {t('projectDetail.featuredBadge')}
                    </span>
                  )}
                </div>
                
                <p className="text-lg text-primary-700 leading-relaxed">
                  {project.description}
                </p>
              </div>
              
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-primary-800 mb-3 flex items-center">
                  <Tag size={18} className="mr-2 text-accent-600" />
                  {t('projectDetail.techTitle')}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-primary-100 text-primary-700 px-3 py-1.5 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    // rel="noopener noreferrer"
                    className="flex items-center bg-accent-600 hover:bg-accent-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
                  >
                    <ExternalLink size={18} className="mr-2" />
                    {t('projectDetail.liveDemo')}
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center bg-accent-600 hover:bg-accent-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
                  >
                    <ArrowUpRight   size={18} className="mr-2" />
                    {t('projectDetail.liveVersion')}
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center border border-primary-300 bg-white hover:bg-primary-50 text-primary-800 font-medium px-6 py-3 rounded-lg transition-colors"
                  >
                    <Github size={18} className="mr-2" />
                    {t('projectDetail.viewSource')}
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Project Navigation - Next/Previous */}
        <div className="mt-12">
          <h3 className="text-lg font-semibold text-primary-800 mb-4">
            {t('projectDetail.otherProjects')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.filter(p => p.id !== project.id).slice(0, 2).map((relatedProject) => (
              <Link
                key={relatedProject.id}
                to={`/projects/${relatedProject.id}`}
                className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={relatedProject.imageUrl}
                    alt={relatedProject.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-medium text-primary-800 group-hover:text-accent-600 transition-colors">
                    {relatedProject.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectDetailPage;