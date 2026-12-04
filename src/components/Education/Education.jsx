import { localizedContent } from '../../data/portfolioData';
import { usePreferences } from '../../context/PreferencesContext';
import DegreeCard from './DegreeCard';
import styles from './Education.module.css';

function Education({ onOpenCertificate }) {
  const { language } = usePreferences();
  const { degrees } = localizedContent[language];

  return (
    <section id="degrees" className="section-wrapper" aria-labelledby="degrees-heading">
      <div className="section-inner">
        <h2 id="degrees-heading" className="section-title">
          {degrees.heading}
        </h2>

        <div className={styles.grid}>
          {degrees.items.map((degree) => (
            <DegreeCard
              key={degree.id}
              degree={degree}
              ariaPrefix={degrees.ariaPrefix}
              onSelect={() =>
                onOpenCertificate({
                  src: degree.certificateImage,
                  title: `${degree.title} — ${degree.institution}`,
                })
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
