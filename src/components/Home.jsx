import { portfolioData } from '../App';
import styles from '../styles/Home.module.css';

function Home({ scrollToSection }) {
  return (
    <section id="home" className={styles.home}>
      <div className={styles.container}>
        {/* Profile Image - Conditional rendering */}
        {portfolioData.profileImage ? (
          <img 
            src={portfolioData.profileImage} 
            alt={portfolioData.name}
            className={styles.avatar}
            style={{ fontSize: 'inherit' }}
          />
        ) : (
          <div className={styles.avatar}>
            👨‍💻
          </div>
        )}
        
        <h1 className={styles.title}>
          {portfolioData.name}
        </h1>
        <p className={styles.tagline}>{portfolioData.tagline}</p>
        <p className={styles.bio}>
          {portfolioData.bio}
        </p>
        <div className={styles.btnGroup}>
          <button
            onClick={() => scrollToSection('projects')}
            className={styles.btnPrimary}
          >
            View My Work
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className={styles.btnSecondary}
          >
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}

export default Home;