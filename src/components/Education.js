import React from 'react';
import { motion } from 'framer-motion';

const educationData = [
  {
    degree: 'B.Tech in Computer Science',
    institution: 'Bhagwan Parshuram Institute of Technology, New Delhi',
    period: '2023 – 2027',
    description:
      'Data Structures & Algorithms · AI/ML Fundamentals · Database Management · Object-Oriented Programming · Web Technologies · Operating Systems · Computer Networks',
    tools: 'Python · C/C++ · Java · JavaScript · React · MySQL · Git · VS Code · ChatGPT · MS Office Suite',
    highlights: [
      'CGPA: 8.845 — consistently among top performers in the department',
      'Built full-stack projects integrating AI/ML, NLP, multilingual voice systems, and real-time logistics algorithms',
      '2nd Runner-Up at NSUT Fintechstico Hackathon (₹20,000 prize); Participated in Smart India Hackathon, Myntra Women Hackathon, Adobe Hackathon',
    ],
  },
  {
    degree: 'XII (CBSE) — PCM',
    institution: 'Oxford Senior Secondary School, New Delhi',
    period: '2021 – 2022',
    description: 'Physics · Chemistry · Mathematics · Computer Science · English',
    tools: 'Score: 92%',
    highlights: [
      'Scored 92% in CBSE Board Examinations — strong foundation in mathematics and logical reasoning',
      'Developed early interest in programming and algorithmic problem-solving',
      'Represented school in inter-school science and technology competitions',
    ],
  },
];

const Education = () => (
  <section id="education" className="education-section">
    <div className="section-container">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        EDUCATION
      </motion.h2>

      <div className="education-grid">
        {educationData.map((edu, i) => (
          <motion.div
            key={i}
            className="education-card"
            initial={{ opacity: 0, y: 80, rotateX: -20 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: i * 0.3, type: 'spring', stiffness: 80 }}
            whileHover={{
              scale: 1.02, y: -10,
              transition: { type: 'spring', stiffness: 300 },
            }}
          >
            <motion.div
              className="card-icon"
              animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
            >
              🎓
            </motion.div>

            <h3 className="degree">{edu.degree}</h3>

            <div className="education-meta">
              <span className="institution">{edu.institution}</span>
              <span className="period">{edu.period}</span>
            </div>

            <div className="education-section-block">
              <h4 className="section-label">Key Courses</h4>
              <p className="education-description">{edu.description}</p>
            </div>

            <div className="education-section-block">
              <h4 className="section-label">Tools & Skills</h4>
              <p className="education-tools">{edu.tools}</p>
            </div>

            <div className="education-section-block">
              <h4 className="section-label">Highlights</h4>
              <ul className="highlights">
                {edu.highlights.map((h, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 + j * 0.1 }}
                  >
                    {h}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
