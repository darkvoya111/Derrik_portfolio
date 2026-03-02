'use client';
import Skills from '@/components/main/Skills';
import Hero from '@/components/main/Hero';
import Footer from '@/components/main/Footer';
import Services from '@/components/main/Services';
import Projects from '@/components/main/Projects';
import React from 'react';
import Statistic from '@/components/main/Statistic';
import ContactMe from '@/components/ui/ContactMe';
import CareerTimeline from '@/components/main/CareerTimeline';

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-12 md:gap-24 lg:gap-32">
        <Hero />
        <Services />
        <Projects />
        <Statistic />
        <CareerTimeline />
        <Skills />
        <ContactMe />
        <Footer />
      </div>
    </main>
  );
}
