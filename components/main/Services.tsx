'use client';
import { ServicesData } from '@/data/Services';
import React from 'react';
import Image from 'next/image';
import SectionHeader from '../ui/SectionHeader';
import { ShoppingCartIcon } from '@heroicons/react/24/solid';
import ServiceItem from '../ui/ServiceItem';
import { slideInFromLeft } from '@/utils/motion';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import curve1 from '@/public/curve-1.svg';
import curve2 from '@/public/curve-2.svg';

const Services = () => {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <>
      <section className="px-4 lg:px-8 xl:px-16" id="services">
        
        <div className="container mx-auto flex flex-col items-center lg:flex-row">
          <div className="w-full">
            <ul className="w-full">
              {ServicesData.map((service) => (
                <ServiceItem
                  key={service.id}
                  id={service.id}
                  name={service.name}
                  description={service.description}
                  icon={service.icon}
                />
              ))}
            </ul>
          </div>

        </div>
      </section>
    </>
  );
};

export default Services;
