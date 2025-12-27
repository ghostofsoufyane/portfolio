import { portfolioData } from '../App';
import { Github, ExternalLink } from 'lucide-react';
import styles from '../styles/Projects.module.css';

function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Project Showcase
        </h2>
        <p className={styles.subtitle}>
          Labs completed during M1.STIC Web Application Design
        </p>
        
        <div className={styles.grid}>
          {portfolioData.labs.map(lab => (
            <div key={lab.id} className={styles.card}>
              <h3 className={styles.cardTitle}>
                {lab.title}
              </h3>
              <p className={styles.cardDesc}>{lab.description}</p>
              
              <div className={styles.techStack}>
                {lab.tech.map(tech => (
                  <span key={tech} className={styles.badge}>
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className={styles.links}>
                <a
                  href={lab.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  <Github size={16} />
                  Code
                </a>
                {lab.demo && (
                  <a
                    href={lab.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;