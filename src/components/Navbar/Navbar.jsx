import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const links = ['About', 'Services', 'Work', 'Contact'];

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="w-full flex justify-between items-center px-6 md:px-20 py-8"
    >
      <div className="text-3xl font-heading font-bold text-lavender-dark">
        Somashree.
      </div>
      <div className="hidden md:flex gap-12 items-center">
        {links.map(link => (
          <a key={link} href={`#${link.toLowerCase()}`} className="text-base font-body text-text-main hover:text-lavender-base transition-colors">
            {link}
          </a>
        ))}
      </div>
      <div className="md:hidden">
        {/* Mobile menu button placeholder */}
        <button aria-label="Menu" className="text-lavender-dark text-2xl">☰</button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
