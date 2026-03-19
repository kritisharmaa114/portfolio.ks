import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const slides = [
  {
    id: 1,
    title: 'Hackathons',
    subtitle: 'Competitive Builder',
    description: '2nd Runner-Up at NSUT Fintechstico (₹20,000 prize). Participated in Smart India Hackathon, Myntra Women Hackathon & Adobe Hackathon. Love the pressure, energy, and shipping fast.',
    image: `${process.env.PUBLIC_URL}/hobby-hackathon.png`,
    color: '#FF1493',
  },
  {
    id: 2,
    title: 'Campus Life',
    subtitle: 'Always Exploring',
    description: 'Between lectures, events, and deadlines — college life keeps me grounded. Every day is a chance to learn something new, meet someone interesting, or break something in production.',
    image: `${process.env.PUBLIC_URL}/hobby-campus.png`,
    color: '#00FFFF',
  },
  {
    id: 3,
    title: 'Volunteering',
    subtitle: 'Social Changemaker',
    description: 'Led 70+ outreach events across NGOs, government schools, and special-needs centers. I believe technology and compassion go hand in hand.',
    image: `${process.env.PUBLIC_URL}/hobby-volunteer.png`,
    color: '#FFD700',
  },
  {
    id: 4,
    title: 'Events & Fests',
    subtitle: 'Networking Maven',
    description: 'Business conclaves, tech fests, cultural events — I love being in the thick of it. Every event is a chance to meet brilliant people and spark new ideas.',
    image: `${process.env.PUBLIC_URL}/hobby-event.png`,
    color: '#FF00FF',
  },
  {
    id: 5,
    title: 'Exploring AI',
    subtitle: 'Future Enthusiast',
    description: 'Fascinated by AI/ML, NLP, and how intelligent systems can solve everyday challenges — especially for underserved communities. Always learning, always building.',
    image: `${process.env.PUBLIC_URL}/hobby-ai.png`,
    color: '#00FF88',
  },
];

const EmailIcon = () => (
  <svg className="banner-icon" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);
const LinkedInIcon = () => (
  <svg className="banner-icon" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);
const PhoneIcon = () => (
  <svg className="banner-icon" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
  </svg>
);

const BannerContent = ({ ariaHidden }) => (
  <div className="banner-content" aria-hidden={ariaHidden}>
    <a href="mailto:kritisharmaa8287@gmail.com" className="banner-item">
      <EmailIcon /><span>kritisharmaa8287@gmail.com</span>
    </a>
    <span className="banner-separator">✦</span>
    <a href="https://www.linkedin.com/in/kriti-sharma-0a79a1281" target="_blank" rel="noopener noreferrer" className="banner-item">
      <LinkedInIcon /><span>linkedin.com/in/kriti-sharma</span>
    </a>
    <span className="banner-separator">✦</span>
    <a href="tel:+918287282873" className="banner-item">
      <PhoneIcon /><span>+91-8287282873</span>
    </a>
    <span className="banner-separator">✦</span>
  </div>
);

const WhenNotWorking = () => {
  const wrapperRef = useRef(null);
  const scroll = (dir) => {
    if (wrapperRef.current)
      wrapperRef.current.scrollBy({ left: dir === 'left' ? -440 : 440, behavior: 'smooth' });
  };

  return (
    <section id="when-not-working" className="when-not-working-section">
      <motion.h2
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        WHEN I'M NOT WORKING
      </motion.h2>

      <div className="carousel-container">
        <button className="carousel-btn prev" onClick={() => scroll('left')}><span>‹</span></button>
        <div className="slides-wrapper" ref={wrapperRef}>
          {slides.map((slide, i) => (
            <motion.div
              key={slide.id}
              className="slide"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ '--slide-color': slide.color }}
            >
              <div className="slide-image-container">
                <img src={slide.image} alt={slide.title} className="slide-image" />
                <div className="image-overlay" />
              </div>
              <div className="slide-content">
                <span className="slide-number">0{slide.id}</span>
                <h3 className="slide-title">{slide.title}</h3>
                <span className="slide-subtitle">{slide.subtitle}</span>
                <p className="slide-description">{slide.description}</p>
                <div className="slide-accent-bar" />
              </div>
            </motion.div>
          ))}
        </div>
        <button className="carousel-btn next" onClick={() => scroll('right')}><span>›</span></button>
      </div>

      <div className="drag-hint"><span>← Drag or use arrows to explore →</span></div>

      <motion.div
        className="footer-section"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.8 }}
      >
        <div className="footer-content">
          <motion.p
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            Let's build something amazing together!
          </motion.p>
          <motion.button
            className="contact-button"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,0,255,0.5)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open('mailto:kritisharmaa8287@gmail.com')}
            tabIndex={0}
          >
            Get In Touch
          </motion.button>
        </div>
      </motion.div>

      <div className="contact-banner">
        <div className="banner-track">
          <BannerContent />
          <BannerContent ariaHidden="true" />
        </div>
      </div>
    </section>
  );
};

export default WhenNotWorking;
