import React from 'react';
import { PenTool, Code, Layers } from 'lucide-react';
import ServiceCard from './ServiceCard';

const Skills = () => {
  const services = [
    {
      title: "UI/UX Design",
      desc: "Crafting intuitive and engaging user interfaces with modern tools and lavender themes.",
      icon: PenTool
    },
    {
      title: "Web Development",
      desc: "Building responsive websites using React, Vite, TailwindCSS and component architecture.",
      icon: Code
    },
    {
      title: "Prototyping",
      desc: "Creating high-fidelity interactive prototypes to test ideas and micro-animations.",
      icon: Layers
    }
  ];

  return (
    <section id="services" className="w-full flex flex-col items-center py-20 md:py-24 px-6 md:px-20 gap-12 md:gap-16">
      <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-main text-center">
        My Expertise
      </h2>
      <div className="w-full flex flex-col md:flex-row justify-between gap-8">
        {services.map((s, idx) => (
          <ServiceCard key={s.title} {...s} delay={0.2 + idx * 0.1} />
        ))}
      </div>
    </section>
  );
};

export default Skills;
