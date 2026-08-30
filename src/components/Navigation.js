import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home',          id: 'main' },
    { label: 'About',         id: 'about' },
    { label: 'Education',     id: 'education' },
    { label: 'Projects',      id: 'projects' },
    { label: 'Life',          id: 'when-not-working' },
  ];

  return (
    <motion.nav
      className={`navigation ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-left">
          <motion.div
            className="logo"
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollTo('main')}
            tabIndex={0}
          >
            KS
          </motion.div>
        </div>

        {/* Nav Links */}
        <div className="nav-center">
          {navLinks.map(({ label, id }) => (
            <motion.button
              key={id}
              onClick={() => scrollTo(id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              tabIndex={0}
            >
              {label}
            </motion.button>
          ))}
        </div>

        {/* Resume CTA */}
        <div className="nav-right">
          <motion.a
            className="cta-button"
            href={`${process.env.PUBLIC_URL}/RESUME_KS.pdf`}
            download="Kriti_Sharma_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            tabIndex={0}
          >
            <span className="btn-icon">↓</span>RESUME
          </motion.a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
