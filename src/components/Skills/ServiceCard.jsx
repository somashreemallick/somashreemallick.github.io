import React from 'react';
import { motion } from 'framer-motion';

const ServiceCard = ({ icon: Icon, title, desc, delay }) => {
  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-white p-8 md:p-10 flex flex-col gap-5 rounded-3xl shadow-[0_12px_32px_rgba(157,114,255,0.1)] hover:shadow-[0_20px_40px_rgba(157,114,255,0.2)] transition-shadow w-full md:w-1/3"
    >
      <div className="bg-lavender-light w-16 h-16 rounded-2xl flex items-center justify-center">
        <Icon className="text-lavender-base" size={32} />
      </div>
      <h3 className="font-heading text-2xl font-semibold text-text-main">
        {title}
      </h3>
      <p className="font-body text-base text-text-sub leading-relaxed">
        {desc}
      </p>
    </motion.div>
  );
};

export default ServiceCard;
