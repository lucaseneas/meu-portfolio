import { localizedContent } from '../../data/portfolioData';
import { usePreferences } from '../../context/PreferencesContext';
import styles from './Footer.module.css';

function Footer() {
  const { language } = usePreferences();
  const { ui } = localizedContent[language];
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`section-inner ${styles.inner}`}>
        <p className={styles.copy}>
          © {currentYear} Lucas Eneas Marcovechio. {ui.copyright}
        </p>
        <a className={styles.backToTop} href="#home">
          {ui.backToTop}
        </a>
      </div>
    </footer>
  );
}

export default Footer;
