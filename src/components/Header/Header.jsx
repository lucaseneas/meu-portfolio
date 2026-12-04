import { useEffect, useState } from 'react';
import logo from '../../images/logo.webp';
import { localizedContent } from '../../data/portfolioData';
import { usePreferences } from '../../context/PreferencesContext';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from '../Icons/Icons';
import styles from './Header.module.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, language, toggleTheme, toggleLanguage } = usePreferences();

  const content = localizedContent[language];
  const { navLinks, ui } = content;
  const leftLinks = navLinks.slice(0, 4);
  const rightLinks = navLinks.slice(4);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1020) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
        <nav className={styles.nav} aria-label={ui.mainNavLabel}>
          <div className={styles.leftSlot}>
            <ul className={styles.navGroup}>
              {leftLinks.map((link) => (
                <li key={link.href}>
                  <a className={styles.navLink} href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a className={styles.logoLink} href="#home" aria-label={ui.homeLogoLabel}>
            <img className={styles.logoImg} src={logo} alt="Logo Lucas Eneas" />
          </a>

          <div className={styles.rightSlot}>
            <ul className={styles.navGroup}>
              {rightLinks.map((link) => (
                <li key={link.href}>
                  <a className={styles.navLink} href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className={styles.controls}>
              <button
                type="button"
                className={styles.controlBtn}
                onClick={toggleLanguage}
                aria-label={ui.switchLanguageLabel}
                title={ui.switchLanguageLabel}
              >
                <span className={styles.langCode}>{language === 'pt' ? 'PT' : 'EN'}</span>
              </button>

              <button
                type="button"
                className={styles.controlBtn}
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? ui.switchToLight : ui.switchToDark}
                title={theme === 'dark' ? ui.switchToLight : ui.switchToDark}
              >
                {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
              </button>

              <button
                type="button"
                className={styles.menuToggle}
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={isMenuOpen ? ui.closeMenuLabel : ui.openMenuLabel}
              >
                {isMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {isMenuOpen && (
        <div
          className={styles.backdrop}
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      <aside
        id="mobile-navigation-drawer"
        className={`${styles.mobileDrawer} ${isMenuOpen ? styles.mobileDrawerOpen : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <ul className={styles.mobileList}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                className={styles.mobileLink}
                href={link.href}
                onClick={closeMenu}
                tabIndex={isMenuOpen ? 0 : -1}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}

export default Header;
