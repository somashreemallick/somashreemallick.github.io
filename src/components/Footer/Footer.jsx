import React from 'react';

const Footer = () => {
  const socialLinks = ['LinkedIn', 'Dribbble', 'Behance', 'Twitter'];

  return (
    <footer id="contact" className="w-full bg-lavender-dark py-12 px-6 md:px-20 flex flex-col md:flex-row justify-between items-center gap-8 mt-12">
      <div className="flex flex-col items-center md:items-start gap-2">
        <div className="text-2xl font-heading font-bold text-white">
          Somashree.
        </div>
        <div className="font-body text-lavender-light text-sm flex flex-col items-center md:items-start gap-1">
          <a href="mailto:hello@somashree.design" className="hover:text-white transition-colors">hello@somashree.design</a>
          <a href="tel:+15551234567" className="hover:text-white transition-colors">+1 (555) 123-4567</a>
        </div>
      </div>
      
      <div className="flex flex-wrap justify-center gap-6 md:gap-8">
        {socialLinks.map(link => (
          <a key={link} href="#" className="font-body text-base text-lavender-light hover:text-white transition-colors">
            {link}
          </a>
        ))}
      </div>
      
      <div className="font-body text-sm text-lavender-light opacity-80 text-center md:text-right">
        © 2026 Somashree. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
