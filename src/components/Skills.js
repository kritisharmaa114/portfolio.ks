import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  { name: 'Python',        icon: '🐍', color: '#3776AB' },
  { name: 'C / C++',       icon: '⚙️', color: '#00599C' },
  { name: 'Java',          icon: '☕', color: '#F89820' },
  { name: 'JavaScript',    icon: '✨', color: '#F7DF1E' },
  { name: 'PHP',           icon: '🐘', color: '#777BB4' },
  { name: 'React',         icon: '⚛️', color: '#61DAFB' },
  { name: 'Node.js / Express', icon: '🟢', color: '#339933' },
  { name: 'HTML / CSS',    icon: '🌐', color: '#E34F26' },
  { name: 'MySQL',         icon: '🗃️', color: '#4479A1' },
  { name: 'AI / ML',       icon: '🤖', color: '#FF5722' },
  { name: 'Data Analysis', icon: '🔍', color: '#9C27B0' },
  { name: 'Git',           icon: '🌿', color: '#F05033' },
  { name: 'Front-End Dev', icon: '🖥️', color: '#00BCD4' },
];

const cardVariants = {
  hidden:  { opacity: 0, y: 40, scale: 0.8 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
};

const Skills = () => (
  <section id="skills" className="skills-section">
    <div className="section-container">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        SKILLS
      </motion.h2>

      <motion.div
        className="skills-container"
        variants={{
          hidden:  { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        {skillsData.map((skill, i) => (
          <motion.div
            key={i}
            className="skill-card"
            variants={cardVariants}
            whileHover={{
              scale: 1.08, y: -10,
              boxShadow: `0 20px 40px ${skill.color}40`,
            }}
            style={{ '--skill-color': skill.color }}
          >
            <motion.span
              className="skill-icon"
              animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
            >
              {skill.icon}
            </motion.span>
            <span className="skill-name">{skill.name}</span>
            <div className="skill-glow" style={{ background: skill.color }} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Skills;
