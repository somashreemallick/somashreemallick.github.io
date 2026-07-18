import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const ProjectCard = ({ title, category, imgUrl, delay }) => {
  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="flex flex-col gap-4 w-full group"
    >
      <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden relative bg-lavender-light shadow-md">
        <img 
          src={imgUrl} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-lavender-base/60 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="flex items-center gap-2 bg-white text-lavender-dark px-6 py-3 rounded-full font-body font-semibold hover:scale-105 transition-transform">
            View Case Study
            <ExternalLink size={18} />
          </button>
        </div>
      </div>
      <div>
        <h3 className="font-heading text-2xl md:text-3xl font-bold text-text-main">
          {title}
        </h3>
        <p className="font-body text-base text-text-sub mt-1">
          {category}
        </p>
      </div>
    </motion.div>
  );
};

const FeaturedProjects = () => {
  const projects = [
    {
      title: "Lumière Nail Polish",
      category: "E-Commerce Website",
      imgUrl: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Aura Essentials",
      category: "Online Marketplace",
      imgUrl: "https://images.unsplash.com/photo-1584305587054-972166e51c6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="work" className="w-full flex flex-col items-center py-20 md:py-24 px-6 md:px-20 gap-12 md:gap-16">
      <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-main text-center">
        Featured Projects
      </h2>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 max-w-6xl">
        {projects.map((p, idx) => (
          <ProjectCard key={p.title} {...p} delay={0.2 + idx * 0.1} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
