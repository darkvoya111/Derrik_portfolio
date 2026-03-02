'use client';
import { SkillsGroups } from '@/data/Skills';
import React from 'react';
import { BeakerIcon } from '@heroicons/react/24/solid';
import SectionHeader from '../ui/SectionHeader';
import { useInView } from 'react-intersection-observer';
import SkillsByGroup from '../ui/SkillsByGroup';

const Skills = () => {
  const { ref } = useInView({ triggerOnce: true });

  return (
    <section
      ref={ref}
      id="skills"
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-4 sm:py-24"
    >
      <div className="w-full h-auto flex flex-col items-center justify-center">
        <SectionHeader
          title="My Technical Knowledge"
          subtitle="Technologies and practices grouped by area."
          Icon={<BeakerIcon />}
        />
      </div>
      <SkillsByGroup groups={SkillsGroups} />
      <div className="w-full h-full absolute top-0 left-0 z-[-10] opacity-30">
        <video
          className="w-full h-full object-cover opacity-40"
          preload="none"
          playsInline
          loop
          muted
          autoPlay
          src="/video/death_star.mp4"
        />
      </div>
    </section>
  );
};

export default Skills;
