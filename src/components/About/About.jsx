import {
  engineeringPractices,
  localizedContent,
  technologiesList,
} from '../../data/portfolioData';
import { usePreferences } from '../../context/PreferencesContext';
import styles from './About.module.css';

function About() {
  const { language } = usePreferences();
  const { about } = localizedContent[language];

  return (
    <section id="about" className="section-wrapper" aria-labelledby="about-heading">
      <div className="section-inner">
        <div className={`glass-panel ${styles.contentCard}`}>
          <h2 id="about-heading" className="section-title">
            {about.heading}
          </h2>

          <div className={styles.paragraphs}>
            {about.paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          <div className={styles.skillsSection}>
            <h3 className={styles.skillsTitle}>{about.skillsTitle}</h3>
            <ul className={styles.techGrid}>
              {technologiesList.map((tech) => (
                <li key={tech.name} className={styles.techItem}>
                  <span
                    className={`${styles.techIconWrap} ${
                      tech.needsLightBg ? styles.techIconLightBg : ''
                    }`}
                  >
                    <img
                      className={styles.techIcon}
                      src={tech.icon}
                      alt={tech.name}
                      width={36}
                      height={36}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className={styles.techLabel}>{tech.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.metaGrid}>
            <div className={styles.metaBlock}>
              <h3 className={styles.skillsTitle}>{about.practicesTitle}</h3>
              <ul className={styles.tagList}>
                {engineeringPractices.map((practice) => (
                  <li key={practice} className={styles.tagItem}>
                    {practice}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.metaBlock}>
              <h3 className={styles.skillsTitle}>{about.languagesTitle}</h3>
              <ul className={styles.languageList}>
                {about.languages.map((lang) => (
                  <li key={lang.name} className={styles.languageItem}>
                    <span className={styles.languageName}>{lang.name}</span>
                    <span className={styles.languageLevel}>{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
