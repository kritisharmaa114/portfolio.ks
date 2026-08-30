import React from 'react';
import { motion } from 'framer-motion';

const projectsData = [
  {
    title: 'iWebs Technology',
    subtitle: 'Full-Stack Development Internship',
    role: 'Full-Stack Development Intern',
    location: 'New Delhi, India',
    date: 'Jun 2026 – Aug 2026',
    icon: '💼',
    color: '#39FF14',
    highlights: [
      'Implemented end-to-end business workflows for a live production application serving 7 user groups — manufacturers/brands, distributors, and salesmen',
      'Built front-end and back-end functionality using PHP and web technologies, translating requirements into business logic, data operations, validation, and functional features',
      'Diagnosed and resolved production issues in a live server environment while coordinating with the team on requirements and debugging, improving reliability and user experience',
    ],
  },
  {
    title: 'BimaFy',
    subtitle: 'AI Insurance Assistant for Rural India',
    role: 'Full-Stack Developer',
    location: 'Delhi, India',
    date: '2025',
    icon: '🛡️',
    color: '#FF00FF',
    highlights: [
      'Built an AI-driven platform to improve insurance awareness in rural populations using multilingual NLP, voice assistance, and WhatsApp integration — improving user clarity by 35%',
      'Designed and implemented a risk-quiz engine and automated comparison reports to accelerate decision-making by 60%',
      'Developed a full-stack system using React, GPT API, and Python for personalized recommendations and data-driven insights',
    ],
  },
  {
    title: 'MaalSaathi',
    subtitle: 'MSME Logistics Optimization Platform',
    role: 'Full-Stack Developer',
    location: 'Delhi, India',
    date: '2025',
    icon: '🚚',
    color: '#00FFFF',
    highlights: [
      'Built a logistics optimization prototype improving operational efficiency by ~30%, addressing MSME pain points like high delivery costs and inefficient supply chains',
      'Developed core modules: onboarding, order placement, real-time tracking, secure payments, and delivery confirmation — reducing manual processing by ~50%',
      'Implemented intelligent logistics-matching algorithms and analytics dashboards to streamline order management and shipment visibility',
    ],
  },
  {
    title: 'School ERP',
    subtitle: 'RBAC-Based School Management System',
    role: 'Full-Stack Developer',
    location: 'New Delhi, India',
    date: '2026',
    icon: '🏫',
    color: '#FFA500',
    highlights: [
      'Designed an RBAC-based ERP for Admin, Teacher, Student, and Parent roles, integrating attendance and fee management workflows for 4 user roles',
      'Built with React, Node.js, Express.js, and MySQL, applying SQL query optimization and indexing to support 500+ concurrent users with sub-200ms response times',
    ],
  },
  {
    title: 'Rotaract Club SAANJH',
    subtitle: 'Social Impact Organization',
    role: 'Founder & Joint Secretary',
    location: 'New Delhi, India',
    date: '2025 – Present',
    icon: '🤝',
    color: '#FFD700',
    highlights: [
      'Founded the club and led 70+ social-impact initiatives in schools, NGOs, and special-needs centers',
      'Coordinated volunteers, stakeholders, outreach, and event execution across the club\u2019s programs',
      'Contributed to winning the District Award for Best Club in the Zone by executing 60+ high-impact events within one week',
    ],
  },
  {
    title: 'DRISHTI',
    subtitle: 'Social Outreach & Awareness Organization',
    role: 'Sergeant at Arms (2025) · Joint Director (2023)',
    location: 'New Delhi, India',
    date: '2023 – 2025',
    icon: '👁️',
    color: '#FF1493',
    highlights: [
      'Led 70+ social-impact events as Sergeant at Arms and supervised 100+ volunteers, driving outreach for underserved populations',
      'Directed 50+ awareness events as Joint Director and supervised 35+ committee members for efficient execution',
      'Coordinated Freshers 2024 event for 200+ students, streamlining communication with 20+ faculty members',
    ],
  },
];

const Projects = () => (
  <section id="projects" className="projects-section">
    <div className="section-container">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        EXPERIENCE, PROJECTS & LEADERSHIP
      </motion.h2>

      <div className="projects-grid">
        {projectsData.map((project, i) => (
          <motion.div
            key={i}
            className="project-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            whileHover={{ y: -8 }}
            style={{ '--accent-color': project.color }}
          >
            {/* Card Header */}
            <div className="project-header">
              <motion.div
                className="project-icon"
                animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }}
              >
                {project.icon}
              </motion.div>
              <div className="project-meta">
                <span className="project-role">{project.role}</span>
                <span className="project-date">{project.date}</span>
              </div>
            </div>

            {/* Card Body */}
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-location">📍 {project.location}</p>
              <ul className="project-highlights">
                {project.highlights.map((h, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + j * 0.1 }}
                  >
                    {h}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="card-accent-bar" style={{ background: project.color }} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
