import { useState } from 'react';
import { localizedContent } from '../../data/portfolioData';
import { usePreferences } from '../../context/PreferencesContext';
import styles from './Experience.module.css';

function Experience() {
  const { language } = usePreferences();
  const { experiences, ui } = localizedContent[language];
  const [selectedId, setSelectedId] = useState(experiences.items[0].id);

  const activeJob =
    experiences.items.find((job) => job.id === selectedId) || experiences.items[0];

  return (
    <section
      id="jobs"
      className={`section-wrapper ${styles.section}`}
      aria-labelledby="jobs-heading"
    >
      <div className="section-inner">
        <h2 id="jobs-heading" className="section-title">
          {experiences.heading}
        </h2>

        <div className={styles.layout}>
          <div
            className={styles.tabList}
            role="tablist"
            aria-label={ui.experienceTabsLabel}
          >
            {experiences.items.map((job) => {
              const isSelected = job.id === activeJob.id;
              return (
                <button
                  key={job.id}
                  type="button"
                  role="tab"
                  id={`job-tab-${job.id}`}
                  aria-selected={isSelected}
                  aria-controls={`job-panel-${job.id}`}
                  className={`${styles.tabButton} ${isSelected ? styles.tabActive : ''}`}
                  onClick={() => setSelectedId(job.id)}
                >
                  <span className={styles.tabCompany}>{job.company}</span>
                  <span className={styles.tabPeriod}>{job.period}</span>
                </button>
              );
            })}
          </div>

          <article
            id={`job-panel-${activeJob.id}`}
            role="tabpanel"
            aria-labelledby={`job-tab-${activeJob.id}`}
            className={styles.panel}
          >
            <div className={styles.panelHeader}>
              <div className={styles.logoBox}>
                {activeJob.logo ? (
                  <img
                    className={styles.logo}
                    src={activeJob.logo}
                    alt={`Logo ${activeJob.company}`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className={styles.monogram} aria-hidden="true">
                    {activeJob.monogram}
                  </span>
                )}
              </div>

              <div>
                <p className={styles.periodBadge}>
                  {activeJob.period}
                  {activeJob.location ? ` · ${activeJob.location}` : ''}
                </p>
                <h3 className={styles.roleTitle}>{activeJob.role}</h3>
                <p className={styles.companyName}>{activeJob.company}</p>
              </div>
            </div>

            <ul className={styles.highlights}>
              {activeJob.highlights.map((item, index) => (
                <li key={index} className={styles.highlightItem}>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Experience;
