import styles from './Education.module.css';

function DegreeCard({ degree, ariaPrefix, onSelect }) {
  const { icon, title, institution, year } = degree;

  return (
    <button
      type="button"
      className={styles.orbButton}
      onClick={onSelect}
      aria-label={`${ariaPrefix} ${title} (${institution}, ${year})`}
    >
      <span className={styles.orbRing} aria-hidden="true" />
      <span className={styles.orbInner}>
        <img
          className={styles.orbIcon}
          src={icon}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
        <span className={styles.orbTitle}>{title}</span>
        <span className={styles.orbMeta}>{institution}</span>
        <span className={styles.orbYear}>{year}</span>
      </span>
    </button>
  );
}

export default DegreeCard;
