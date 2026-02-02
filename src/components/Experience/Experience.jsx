import { motion } from 'framer-motion';
import { experiences } from '../../data/content';
import './Experience.css';

const Experience = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="experience" className="experience section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">
            My professional journey and the companies I've had the pleasure to
            work with.
          </p>
        </motion.div>

        <motion.div
          className="experience__timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="experience__item"
              variants={itemVariants}
            >
              <div className="experience__marker">
                <div className="experience__dot"></div>
                {index < experiences.length - 1 && (
                  <div className="experience__line"></div>
                )}
              </div>

              <div className="experience__content">
                <div className="experience__header">
                  <div>
                    <h3 className="experience__company">{exp.company}</h3>
                    <p className="experience__role">{exp.role}</p>
                  </div>
                  <span className="experience__period">{exp.period}</span>
                </div>

                <p className="experience__description">{exp.description}</p>

                <div className="experience__technologies">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="experience__tech">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
