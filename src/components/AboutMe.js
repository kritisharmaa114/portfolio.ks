import React from 'react';
import { motion } from 'framer-motion';

const AboutMe = () => (
  <section id="about" className="about-me">
    <div className="about-background" />

    {/* Sparkles */}
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="sparkle-star"
        style={{
          left: `${Math.random() * 100}%`,
          top:  `${Math.random() * 100}%`,
          fontSize: `${12 + Math.random() * 20}px`,
        }}
        animate={{
          y: [0, -30, 0],
          opacity: [0.2, 1, 0.2],
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 3 + Math.random() * 3,
          repeat: Infinity,
          delay: Math.random() * 2,
        }}
      >
        ✦
      </motion.div>
    ))}

    {/* Header */}
    <motion.div
      className="section-header"
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, type: 'spring' }}
    >
      <h1 className="funky-title">GET TO KNOW ME</h1>
      <div className="title-underline" />
    </motion.div>

    {/* Content */}
    <div className="about-content">
      {/* Photo */}
      <motion.div
        className="picture-frame-container"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, type: 'spring' }}
      >
        <motion.div
          className="picture-frame"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          {/* Replace kriti-profile.png with your actual photo in /public */}
          <img
            src={`${process.env.PUBLIC_URL}/kriti-profile.png`}
            alt="Kriti Sharma"
            className="profile-image"
          />
          <div className="frame-accent" />
        </motion.div>
      </motion.div>

      {/* Text */}
      <div className="about-text-content">
        <motion.div
          className="about-card"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring', delay: 0.2 }}
        >
          <h2 className="about-greeting">Hi, I'm Kriti</h2>
          <div className="about-divider" />
          <p className="about-text">
            I'm a{' '}
            <span className="highlight">Computer Science</span> student at{' '}
            <span className="highlight">BPIT, New Delhi</span> with a CGPA of{' '}
            <span className="highlight">8.845</span>, passionate about
            building technology that solves real problems. I recently wrapped up
            a Full-Stack Development internship at{' '}
            <span className="highlight">iWebs Technology</span>, shipping features
            for a live production application used by manufacturers, distributors,
            and salesmen.
          </p>
          <p className="about-text">
            I've built <span className="highlight">BimaFy</span>, an AI-driven
            insurance platform for rural India using multilingual NLP and WhatsApp
            integration, <span className="highlight">MaalSaathi</span>, a
            logistics optimization tool for MSMEs, and{' '}
            <span className="highlight">School ERP</span>, an RBAC-based system
            handling attendance and fees for 500+ concurrent users. I also founded{' '}
            <span className="highlight">Rotaract Club SAANJH</span> and led
            70+ social-impact events across NGOs, schools, and special-needs centers.
          </p>
          <p className="about-text">
            I'm a two-time hackathon competitor (NSUT Fintechstico 2nd Runner-Up 🏆),
            AI-certified through the Samsung Innovation Campus, curious by nature,
            and driven by a deep belief that technology should empower every
            community. Outside of code, I'm either volunteering, mentoring juniors,
            or hunting for the next hackathon.
          </p>
        </motion.div>
      </div>
    </div>

    {/* Cat */}
    <motion.div
      className="cats-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="cute-cat pixel-cat"
        initial={{ opacity: 0, y: 50, scale: 0.8 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, type: 'spring' }}
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        <motion.img
          src={`${process.env.PUBLIC_URL}/cat-pixel.png`}
          alt="Cute pixel cat"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>

    {/* Divider */}
    <motion.div
      className="checkerboard-divider-bottom"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="checkerboard-pattern" />
    </motion.div>
  </section>
);

export default AboutMe;
