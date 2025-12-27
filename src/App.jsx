import { useState, useEffect } from 'react';
import Home from './components/Home';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { Menu, X } from 'lucide-react';
import styles from "./styles/App.module.css";



export const portfolioData = {
  name: "Soufyane Boudendouna",
  tagline: "Junior React Developer",
  bio: "Passionate web developer specializing in React and modern web technologies. Currently pursuing M1.STIC, with a focus on creating responsive, user-friendly applications.",
profileImage: "/profile.JPG",
  email: "soufyane.boudendouna@constantine2.dz",
  linkedin: "https://dz.linkedin.com/in/soufyane-boudendouna-96b080228",
  github: "https://github.com/ghostofsoufyane",
  
  labs: [
    {
      id: 1,
      title: "Lab 1: Static Web Page",
      description: "A foundational HTML/CSS project demonstrating semantic markup and responsive design principles.",
      tech: ["HTML", "CSS"],
      github: "https://github.com/ghostofsoufyane/Lab1.git",
      demo: ""
    },
    {
      id: 2,
      title: "Lab 1 part two: Static Web Page",
      description: "A foundational HTML/CSS project demonstrating semantic markup and responsive design principles.",
      tech: ["HTML", "CSS"],
      github: "https://github.com/ghostofsoufyane/Lab1part2.git",
      demo: ""
    },
    {
      id: 3,
      title: "Lab 2: Interactive Form",
      description: "Form validation and DOM manipulation using vanilla JavaScript with real-time feedback.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/ghostofsoufyane/caw-labs.git",
      demo: ""
    },
    {
      id: 4,
      title: "Lab 3: React Basics",
      description: "Introduction to React components, props, and state management fundamentals.",
      tech: ["React", "Vite"],
      github: "https://github.com/ghostofsoufyane/Lab3.git",
      demo: ""
    },
    {
      id: 5,
      title: "Lab 4: To-Do App",
      description: "Full-featured task management app with CRUD operations and local storage persistence.",
      tech: ["React", "Vite", "CSS Modules"],
      github: "https://github.com/ghostofsoufyane/lab4.git",
      demo: ""
    },
    {
      id: 6,
      title: "Lab 5: Weather Dashboard",
      description: "Real-time weather app consuming REST APIs with error handling and loading states.",
      tech: ["React", "API Integration", "Vite"],
      github: "https://github.com/ghostofsoufyane/lab5.git",
      demo: ""
    },
    {
      id: 7,
      title: "Lab 6: E-commerce Cart",
      description: "Shopping cart with product filtering, sorting, and checkout simulation using React hooks.",
      tech: ["React", "useContext", "useReducer"],
      github: "https://github.com/ghostofsoufyane/lab6-MyFirstVite.git",
      demo: ""
    },
    {
      id: 8,
      title: "Lab 7: Kanban Board",
      description: "Drag-and-drop task board with multiple columns and task management capabilities.",
      tech: ["React", "Drag & Drop", "Vite"],
      github: "https://github.com/ghostofsoufyane/lab7.git",
      demo: ""
    },
   
  ],
  
  skills: {
    languages: ["JavaScript", "HTML5", "CSS3"],
    frameworks: ["React", "Vite"],
    tools: ["Git", "GitHub", "Jest", "NPM", "VS Code"]
  }
};

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className={styles.app}>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.navContainer}>
          <div className={styles.navContent}>
            <div className={styles.logo}>
              {portfolioData.name}
            </div>
            
            <div className={styles.desktopMenu}>
              {['home', 'projects', 'skills', 'contact'].map(section => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`${styles.navLink} ${activeSection === section ? styles.active : ''}`}
                >
                  {section}
                </button>
              ))}
            </div>
            
            <button
              className={styles.mobileMenuBtn}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          
          {mobileMenuOpen && (
            <div className={styles.mobileMenu}>
              {['home', 'projects', 'skills', 'contact'].map(section => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={styles.mobileNavLink}
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <Home scrollToSection={scrollToSection} />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}

export default App;