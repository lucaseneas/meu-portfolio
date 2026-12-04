import { useEffect } from 'react';
import { localizedContent } from '../../data/portfolioData';
import { usePreferences } from '../../context/PreferencesContext';
import { CloseIcon } from '../Icons/Icons';
import styles from './LightboxModal.module.css';

function LightboxModal({ certificate, onClose }) {
  const { language } = usePreferences();
  const { ui } = localizedContent[language];

  useEffect(() => {
    if (!certificate) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      onClick={onClose}
    >
      <div className={styles.dialog} onClick={(event) => event.stopPropagation()}>
        <div className={styles.header}>
          <h3 className={styles.title}>{certificate.title}</h3>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label={ui.closeModalLabel}
            autoFocus
          >
            <CloseIcon size={24} />
          </button>
        </div>

        <div className={styles.imageContainer}>
          <img
            className={styles.image}
            src={certificate.src}
            alt={`${ui.certificatePrefix}: ${certificate.title}`}
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}

export default LightboxModal;
