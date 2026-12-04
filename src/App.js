import { useCallback, useState } from 'react';
import { PreferencesProvider, usePreferences } from './context/PreferencesContext';
import { localizedContent } from './data/portfolioData';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Awards from './components/Awards/Awards';
import Education from './components/Education/Education';
import Courses from './components/Courses/Courses';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import LightboxModal from './components/LightboxModal/LightboxModal';

function PortfolioContent() {
  const { language } = usePreferences();
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const handleOpenCertificate = useCallback((certificate) => {
    setSelectedCertificate(certificate);
  }, []);

  const handleCloseCertificate = useCallback(() => {
    setSelectedCertificate(null);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {localizedContent[language].skipLink}
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Awards onOpenCertificate={handleOpenCertificate} />
        <Education onOpenCertificate={handleOpenCertificate} />
        <Courses />
        <Contact />
      </main>

      <Footer />

      <LightboxModal
        certificate={selectedCertificate}
        onClose={handleCloseCertificate}
      />
    </>
  );
}

function App() {
  return (
    <PreferencesProvider>
      <PortfolioContent />
    </PreferencesProvider>
  );
}

export default App;
