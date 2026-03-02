'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  ServerStackIcon,
  ComputerDesktopIcon,
  CpuChipIcon,
  CloudIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from '@heroicons/react/24/solid';

export interface SkillGroup {
  id: number;
  groupName: string;
  icon?: string;
  items: string[];
}

const groupIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  server: ServerStackIcon,
  desktop: ComputerDesktopIcon,
  cpu: CpuChipIcon,
  cloud: CloudIcon,
  shield: ShieldCheckIcon,
  users: UserGroupIcon,
};

interface SkillsByGroupProps {
  groups: SkillGroup[];
}

const SkillsByGroup = ({ groups }: SkillsByGroupProps) => {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <div ref={ref} className="w-full max-w-5xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group, index) => {
          const IconComponent = group.icon ? groupIcons[group.icon] : null;
          return (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="rounded-xl border border-[#252134] bg-[rgba(33,149,243,0.05)] backdrop-blur-sm p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              {IconComponent && (
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/30">
                  <IconComponent className="w-5 h-5 text-purple-400" />
                </span>
              )}
              <h3 className="Welcome-text text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                {group.groupName}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item, i) => (
                <span
                  key={i}
                  className="text-xs md:text-sm text-gray-300 bg-gray-800/60 border border-gray-600/50 rounded-lg px-3 py-1.5"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillsByGroup;
