'use client';

import React, { useMemo } from 'react';
import ProjectCard from '../ui/ProjectCard';
import { projectsData, type Project } from '@/data/Projects';
import { GlobeAltIcon } from '@heroicons/react/24/solid';
import SectionHeader from '../ui/SectionHeader';
import { ProjectCategories } from '@/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/Tabs';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const Projects = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  const projectsCategories = [
    ProjectCategories.WebApplication,
    ProjectCategories.DesktopApplication,
    ProjectCategories.DevOps,
  ];

  const filterProjectsByCategory = useMemo(() => {
    return projectsCategories.reduce(
      (acc, category) => {
        acc[category] = projectsData.filter((project) => project.category === category);
        return acc;
      },
      {} as Record<ProjectCategories, Project[]>,
    );
  }, [projectsCategories]);

  return (
    <motion.section
      ref={ref}
      className="flex flex-col items-center justify-center py-20 space-y-8 px-4 lg:px-8"
      id="projects"
      aria-labelledby="projects-section-header"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5 }}
    >
      <SectionHeader
        title="My Work Portfolio"
        subtitle="Showcasing projects and contributions"
        Icon={<GlobeAltIcon />}
      />

      <Tabs defaultValue={ProjectCategories.WebApplication} className="w-full max-w-6xl">
        <div className="flex justify-center">
          <TabsList className="inline-flex mb-4 mt-[-24px]">
            {projectsCategories.map((category: ProjectCategories) => (
              <TabsTrigger key={category} value={category} className="capitalize">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {projectsCategories.map((category) => (
          <TabsContent key={category} value={category} className="mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
              {filterProjectsByCategory[category].map((project) => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  src={project.src}
                  title={project.title}
                  description={project.description}
                  githubUrl={project.githubUrl}
                  sourceUrl={project.sourceUrl}
                  youtubeUrl={project.youtubeUrl}
                  startDate={project.startDate}
                  endDate={project.endDate}
                  technologyStack={project.technologyStack}
                  features={project.features}
                  challenges={project.challenges}
                  accomplishments={project.accomplishments}
                />
              ))}
            </div>
            {filterProjectsByCategory[category].length === 0 && (
              <p className="text-center text-gray-400 py-12">No projects in this category yet.</p>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </motion.section>
  );
};

export default Projects;
