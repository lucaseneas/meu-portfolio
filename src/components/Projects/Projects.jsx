import { localizedContent } from '../../data/portfolioData';
import { usePreferences } from '../../context/PreferencesContext';
import ProjectCard from './ProjectCard';
import styles from './Projects.module.css';

function Projects() {
  const { language } = usePreferences();
  const { projects, ui } = localizedContent[language];

  return (
    <section id="projects" className="section-wrapper" aria-labelledby="projects-heading">
      <div className="section-inner">
        <h2 id="projects-heading" className="section-title">
          {projects.heading}
        </h2>

        <div className={styles.grid}>
          {projects.items.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              techUsedLabel={ui.techUsedLabel}
              viewProjectLabel={ui.viewProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
