import { localizedContent } from '../../data/portfolioData';
import { usePreferences } from '../../context/PreferencesContext';
import styles from './Awards.module.css';

function Awards({ onOpenCertificate }) {
  const { language } = usePreferences();
  const { awards, ui } = localizedContent[language];

  return (
    <section id="awards" className="section-wrapper" aria-labelledby="awards-heading">
      <div className="section-inner">
        <h2 id="awards-heading" className="section-title">
          {awards.heading}
        </h2>

        <div className={`glass-panel ${styles.awardsGrid}`}>
          {awards.items.map((award) => (
            <article key={award.id} className={styles.awardCard}>
              <div className={styles.badgeFrame}>
                <img
                  className={styles.badgeImage}
                  src={award.badgeImage}
                  alt={award.title}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <h3 className={styles.awardTitle}>{award.title}</h3>

              <button
                type="button"
                className="gradient-btn"
                onClick={() =>
                  onOpenCertificate({
                    src: award.certificateImage,
                    title: award.title,
                  })
                }
              >
                {ui.viewCertificate}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Awards;
