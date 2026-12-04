import { localizedContent } from '../../data/portfolioData';
import { usePreferences } from '../../context/PreferencesContext';
import styles from './Hero.module.css';

function Hero() {
  const { language } = usePreferences();
  const { hero } = localizedContent[language];

  return (
    <section id="home" className={`section-wrapper ${styles.hero}`}>
      <div className={`section-inner ${styles.heroInner}`}>
        <div className={styles.nameBlock}>
          <div className={styles.firstBlock}>
            <p className={styles.eyebrow}>{hero.greeting}</p>
            <h1 className={styles.displayName}>{hero.firstName}</h1>
          </div>

          <div className={styles.secondBlock}>
            <span className={styles.displayName} aria-hidden="true">
              {hero.lastName}
            </span>
            <span className={styles.srOnly}>{hero.lastName}</span>
            <p className={styles.role}>{hero.role}</p>
          </div>
        </div>

        <div className={styles.bottomRow}>
          <p className={styles.welcomeText}>{hero.welcome}</p>
          <div className={styles.actions}>
            <a href="#projects" className="gradient-btn">
              {hero.primaryCta}
            </a>
            <a href="#contact" className={styles.secondaryLink}>
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <hr className={styles.divider} />
      </div>
    </section>
  );
}

export default Hero;
