import { contactLinks, localizedContent } from '../../data/portfolioData';
import { usePreferences } from '../../context/PreferencesContext';
import {
  GitHubIcon,
  LinkedInIcon,
  LocationIcon,
  MailIcon,
  PhoneIcon,
} from '../Icons/Icons';
import styles from './Contact.module.css';

function Contact() {
  const { language } = usePreferences();
  const { contact } = localizedContent[language];

  return (
    <section id="contact" className="section-wrapper" aria-labelledby="contact-heading">
      <div className="section-inner">
        <h2 id="contact-heading" className="section-title">
          {contact.heading}
        </h2>

        <div className={`glass-panel ${styles.infoCard}`}>
          <address className={styles.addressList}>
            <div className={styles.infoItem}>
              <span className={styles.iconBox}>
                <LocationIcon size={26} />
              </span>
              <div>
                <h3 className={styles.infoLabel}>{contact.addressLabel}</h3>
                <p className={styles.infoValue}>{contactLinks.address}</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.iconBox}>
                <MailIcon size={26} />
              </span>
              <div>
                <h3 className={styles.infoLabel}>{contact.emailLabel}</h3>
                <a className={styles.infoLink} href={`mailto:${contactLinks.email}`}>
                  {contactLinks.email}
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.iconBox}>
                <PhoneIcon size={26} />
              </span>
              <div>
                <h3 className={styles.infoLabel}>{contact.phoneLabel}</h3>
                <a
                  className={styles.infoLink}
                  href={`tel:${contactLinks.phone.replace(/\s+/g, '')}`}
                >
                  {contactLinks.phone}
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.iconBox}>
                <LinkedInIcon size={24} />
              </span>
              <div>
                <h3 className={styles.infoLabel}>{contact.linkedinLabel}</h3>
                <a
                  className={styles.infoLink}
                  href={contactLinks.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/lucas-eneas
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.iconBox}>
                <GitHubIcon size={24} />
              </span>
              <div>
                <h3 className={styles.infoLabel}>{contact.githubLabel}</h3>
                <a
                  className={styles.infoLink}
                  href={contactLinks.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/lucaseneas
                </a>
              </div>
            </div>
          </address>
        </div>
      </div>
    </section>
  );
}

export default Contact;
