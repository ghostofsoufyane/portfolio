import { portfolioData } from '../App';
import { Mail, Linkedin, Github } from 'lucide-react';
import styles from '../styles/Contact.module.css';

function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Get In Touch
        </h2>
        <p className={styles.subtitle}>
          Let's connect and build something amazing together
        </p>
        
        <div className={styles.contentCard}>
          <div className={styles.grid}>
            <a
              href={`mailto:${portfolioData.email}`}
              className={styles.contactCard}
            >
              <Mail className={styles.icon} size={32} />
              <span className={styles.contactText}>
                {portfolioData.email}
              </span>
            </a>
            
            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
            >
              <Linkedin className={styles.iconBlue} size={32} />
              <span className={styles.contactTextBlue}>
                LinkedIn
              </span>
            </a>
            
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
            >
              <Github className={styles.iconPurple} size={32} />
              <span className={styles.contactTextPurple}>
                GitHub
              </span>
            </a>
          </div>
          
          <div className={styles.footer}>
            <p className={styles.footerText}>
              © 2025 {portfolioData.name}. Built with React + Vite.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;