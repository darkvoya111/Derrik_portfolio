import Image from 'next/image';
import React, { useState, memo } from 'react';
import Modal from './Modal';

interface ProjectCardProps {
  id: number;
  src: string;
  title: string;
  description: string;
  githubUrl: string | null;
  sourceUrl: string | null;
  youtubeUrl: string | null;
  startDate: string;
  endDate: string | null;
  technologyStack: string[];
  features?: string[];
  challenges?: string[];
  accomplishments?: string[];
}

const ProjectCard = ({
  id,
  src,
  title,
  description,
  githubUrl: _githubUrl,
  sourceUrl: _sourceUrl,
  youtubeUrl: _youtubeUrl,
  startDate,
  endDate,
  technologyStack,
  features,
  challenges,
  accomplishments,
}: ProjectCardProps) => {
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div
        data-attribute-id={id}
        className="group z-10 flex flex-col overflow-hidden rounded-lg backdrop-blur-lg border border-border-custom  transition-transform duration-300  max-w-[350px] mx-auto relative"
        aria-labelledby={`project-title-${id}`}
        tabIndex={0}
      >
        <div className="w-full h-48 relative p-2">
          <Image
            src={src}
            alt={`Image of ${title}`}
            fill
            className="object-cover z-20 cursor-pointer border-b border-border-custom"
            onClick={() => setModalOpen(true)}
          />
          <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black via-transparent opacity-75 rounded-b-lg" />
          {endDate === null && (
            <div className="z-30 absolute top-2 left-2 bg-gradient-to-b from-[#3c087e1f] to-[#3c087e6b] shadow-inner text-white text-sm font-extrabold py-1 px-3 rounded-3xl flex items-center space-x-2 animate-pulse">
              <span>In Progress</span>
            </div>
          )}
        </div>
        <div className="flex-grow p-4">
          <h1
            className="text-lg font-bold text-center Welcome-text"
            id={`project-title-${id}`}
          >
            {title}
          </h1>
          <p className="mt-2 text-sm text-gray-300 italic text-center">
            {description}
          </p>
        </div>

        <div className="px-4 pb-4">
          <button
            type="button"
            className="w-full button-primary rounded-2xl py-2 text-sm font-semibold text-white"
            onClick={() => setModalOpen(true)}
          >
            View details
          </button>
        </div>

        <div className="absolute inset-0 flex items-start justify-center mt-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span className="text-white bg-black bg-opacity-50 rounded-lg px-4 py-2 z-20">
            Click the image to view details
          </span>
        </div>
      </div>
      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        id={id}
        startDate={startDate}
        endDate={endDate}
        technologyStack={technologyStack}
        description={description}
        title={title}
        imageSrc={src}
        features={features}
        challenges={challenges}
        accomplishments={accomplishments}
      />
    </>
  );
};

export default memo(ProjectCard);
