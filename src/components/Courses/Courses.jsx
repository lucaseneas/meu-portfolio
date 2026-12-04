import { localizedContent } from '../../data/portfolioData';
import { usePreferences } from '../../context/PreferencesContext';
import { ExternalLinkIcon } from '../Icons/Icons';
import styles from './Courses.module.css';

function Courses() {
  const { language } = usePreferences();
  const { courses } = localizedContent[language];

  return (
    <section id="courses" className="section-wrapper" aria-labelledby="courses-heading">
      <div className="section-inner">
        <h2 id="courses-heading" className="section-title">
          {courses.heading}
        </h2>

        <div className={`glass-panel ${styles.container}`}>
          <ul className={styles.list}>
            {courses.items.map((course) => (
              <li key={course.id}>
                <a
                  className={styles.courseLink}
                  href={course.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className={styles.courseContent}>
                    <span className={styles.courseTitle}>{course.title}</span>
                    <span className={styles.courseProvider}>{course.provider}</span>
                  </span>
                  <ExternalLinkIcon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Courses;
