import React from 'react';
import { motion } from 'framer-motion';

/* ── Hanging Lamp ── */
const HangingLamp = ({ color, size, right, delay, duration, cordLength }) => (
  <motion.div
    className="hanging-lamp"
    style={{ '--lamp-color': color, '--lamp-size': size, '--cord-length': cordLength, right }}
    initial={{ opacity: 0, y: -100 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 1, type: 'spring', stiffness: 50, damping: 10 }}
  >
    <div className="lamp-cord" />
    <motion.div
      className="lamp-body"
      animate={{ rotate: [0, 2, -2, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="lamp-fixture" />
      <div className="lamp-bulb">
        <motion.div
          className="lamp-glow"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 0.7 * duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  </motion.div>
);

/* ── Scroll Indicator ── */
const ScrollIndicator = () => (
  <motion.div
    className="scroll-indicator"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 1.5, duration: 0.8 }}
  >
    <motion.div
      className="scroll-mouse"
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="mouse-body">
        <motion.div
          className="mouse-wheel"
          animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
    <motion.div
      className="scroll-line"
      initial={{ height: 0 }}
      animate={{ height: 40 }}
      transition={{ delay: 2, duration: 0.5 }}
    >
      <motion.div
        className="scroll-dot"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
    <motion.span
      className="scroll-text"
      animate={{ opacity: [0.6, 1, 0.6] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      SCROLL
    </motion.span>
  </motion.div>
);

/* ── Main Page ── */
const MainPage = () => (
  <section id="main" className="main-page">
    {/* Background */}
    <div
      className="background-image"
      style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/cyberpunk-background.png)` }}
    />
    <div className="background-overlay" />

    {/* Lamps */}
    <div className="lamps-container">
      <HangingLamp color="#FFD700" size="65px" right="8%"  delay={0.5} duration={4} cordLength="200px" />
      <HangingLamp color="#FFA500" size="50px" right="20%" delay={0.8} duration={5} cordLength="280px" />
    </div>

    {/* Hero Content */}
    <motion.div
      className="main-content"
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.3, delayChildren: 0.2 } },
      }}
      initial="hidden"
      animate="visible"
    >
      <div className="hero-row">
        <div className="hero-text">
          <motion.span
            className="greeting"
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 50, damping: 12, delay: 0.3, duration: 1.5 }}
          >
            Hello, I'm
          </motion.span>
          <motion.h1
            className="name-title"
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 40, damping: 15, delay: 0.8, duration: 2 }}
          >
            KRITI SHARMA
          </motion.h1>
        </div>

        <motion.div
          className="info-box"
          variants={{
            hidden: { opacity: 0, scale: 0.5, rotate: -10 },
            visible: {
              opacity: 1, scale: 1, rotate: -1,
              transition: { type: 'spring', stiffness: 200, damping: 15 },
            },
          }}
          whileHover={{ scale: 1.03, rotate: 0, transition: { type: 'spring', stiffness: 300 } }}
        >
          <div className="info-box-header">
            <span>ABOUT ME</span>
            <div className="header-dots">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
          </div>
          <div className="info-box-content">
            <p>
              A builder and problem-solver who loves turning ideas into real products.
              I blend CS fundamentals with AI/ML and full-stack development to create
              solutions that create real-world impact — from fintech to social change.
            </p>
            <div className="barcode" />
          </div>
        </motion.div>
      </div>

      <ScrollIndicator />
    </motion.div>
  </section>
);

export default MainPage;
