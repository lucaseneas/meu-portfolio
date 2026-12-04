import { ExternalLinkIcon } from '../Icons/Icons';
import styles from './Projects.module.css';

function ProjectCard({ project, techUsedLabel, viewProjectLabel }) {
  const { image, title, description, technologies, link, statusLabel } = project;
  const isExternal = link.startsWith('http');

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          className={styles.projectImage}
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.description}>{description}</p>

        <div className={styles.techBlock}>
          <span className={styles.techHeading}>{techUsedLabel}</span>
          <ul className={styles.techList}>
            {technologies.map((tech) => (
              <li
                key={tech.name}
                className={`${styles.techBadge} ${
                  tech.needsLightBg ? styles.techBadgeLightBg : ''
                }`}
                title={tech.name}
              >
                <img
                  src={tech.icon}
                  alt={tech.name}
                  width={26}
                  height={26}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.cardFooter}>
          {link ? (
            <a
              href={link}
              className="gradient-btn"
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span>{statusLabel || viewProjectLabel}</span>
              {link !== '#home' && <ExternalLinkIcon size={16} />}
            </a>
          ) : (
            <span className={styles.statusPill}>{statusLabel}</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
