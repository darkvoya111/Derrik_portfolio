'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaCode } from 'react-icons/fa';
import { TextGenerateEffect } from '../ui/TextGenerateEffect';
import { slideInFromLeft, slideInFromRight } from '@/utils/motion';
import StarsCanvas from './StarBackground';

const socialLinks = [
  {
    href: 'https://github.com/developer0116',
    label: 'GitHub',
    icon: <FaGithub />,
  },
  {
    href: 'https://linkedin.com/in/derriklee',
    label: 'LinkedIn',
    icon: <FaLinkedinIn />,
  },
  {
    href: 'mailto:derriklong.work@gmail.com',
    label: 'Email',
    icon: <FaEnvelope />,
  },
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="flex items-center h-auto md:min-h-[70vh] lg:min-h-[80vh] py-2 px-2 mt-12 text-white"
    >
      <div className="container mx-auto flex flex-wrap items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideInFromLeft(1)}
          className="w-full md:w-1/2 flex flex-col md:items-start items-center"
        >
          <div className="flex items-center mb-2">
            <div className="Welcome-box py-2 px-2 border border-[#7042f88b] opacity-[0.9]">
              <FaCode className="text-[#b49bff] mr-[10px] h-5 w-5" />
              <div className="Welcome-text italic md:text-xl text-xs px-2 ml-[-12px] font-semibold">
                Derrik Long - Senior Full Stack & AI Engineer
              </div>
            </div>
          </div>
          <h2 className="md:text-3xl lg:text-4xl text-xl font-bold leading-tight text-gray-200">
            Always {' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              learning
            </span>
            , always{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              building
            </span>
          </h2>
          <h4 className="md:text-xl text-base font-medium text-gray-400 mt-1 mb-[-6px] italic flex ">
            <Image
              src="/usa.svg"
              alt="USA Flag"
              width={24}
              height={24}
              className="mr-2"
            />
            Based in USA
          </h4>

          <TextGenerateEffect
            words="Strategic Lead Full-Stack Engineer with 11+ years of experience (7+ post-grad) delivering high-availability enterprise architectures. Expert in .NET 8, Node.js, and Modern Frontend Frameworks (Angular/React), specializing in the migration of monolithic legacy systems to Cloud-Native microservices. Proven leader of cross-functional engineering teams (scaling to 9 members), with deep domain expertise in Fintech, Healthcare, and Legal-Tech."
          />
          <div className="flex flex-col md:flex-row items-center mt-2 z-20">
            
            <div className="flex gap-4 md:gap-6 justify-center md:justify-end items-center mt-6 md:mt-0 md:ml-6">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white text-2xl md:text-4xl hover:scale-110 transition-transform"
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideInFromRight(1)}
          className="w-full md:w-1/2 px-4 mt-6 md:mt-2 flex justify-center items-center"
        >
          <div className="relative overflow-hidden rounded-3xl bg-[#ffffff10] backdrop-blur-xl border border-border-custom flex justify-center items-center shadow-sm shadow-gray-800 w-[200px] h-[300px] md:w-[250px] md:h-[300px] lg:w-[300px] lg:h-[370px]">
            <Image
              src="/derrik.png"
              alt="Derrik Image"
              className="object-cover object-bottom"
              priority
              fill
              quality={80}
              sizes="(max-width: 768px) 100vw, 
              (max-width: 1200px) 50vw, 
              33vw"
            />
          </div>
        </motion.div>
      </div>
      <StarsCanvas show={true} />
    </section>
  );
};

export default Hero;
