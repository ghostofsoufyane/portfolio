import { portfolioData } from '../App';
import { Code2, Palette, Wrench } from 'lucide-react';
import styles from '../styles/Skills.module.css';

function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Skills & Technologies
        </h2>
        <p className={styles.subtitle}>
          Tech stack mastered during the semester
        </p>
        
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <Code2 className={styles.iconCyan} size={32} />
              <h3 className={styles.cardTitleCyan}>Languages</h3>
            </div>
            <div className={styles.skillList}>
              {portfolioData.skills.languages.map(lang => (
                <div key={lang} className={styles.skillItem}>
                  <div className={styles.dotCyan}></div>
                  <span className={styles.skillText}>{lang}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <Palette className={styles.iconBlue} size={32} />
              <h3 className={styles.cardTitleBlue}>Frameworks</h3>
            </div>
            <div className={styles.skillList}>
              {portfolioData.skills.frameworks.map(fw => (
                <div key={fw} className={styles.skillItem}>
                  <div className={styles.dotBlue}></div>
                  <span className={styles.skillText}>{fw}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <Wrench className={styles.iconPurple} size={32} />
              <h3 className={styles.cardTitlePurple}>Tools</h3>
            </div>
            <div className={styles.skillList}>
              {portfolioData.skills.tools.map(tool => (
                <div key={tool} className={styles.skillItem}>
                  <div className={styles.dotPurple}></div>
                  <span className={styles.skillText}>{tool}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;