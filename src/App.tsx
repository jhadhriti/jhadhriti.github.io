import { useEffect, useMemo } from 'react';
import { siteContent } from './content/siteContent';
import { getSectionVisibility } from './utils/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Research } from './components/Research';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const visibleSections = useMemo(() => getSectionVisibility(siteContent), []);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
      }
    }
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {siteContent.ui.skipToContent}
      </a>

      <Navbar visibleSections={visibleSections} />

      <main id="main-content">
        <Hero visibleSections={visibleSections} />
        <About visibleSections={visibleSections} />
        <Projects visibleSections={visibleSections} />
        <Skills visibleSections={visibleSections} />
        <Research visibleSections={visibleSections} />
        <Contact visibleSections={visibleSections} />
      </main>

      <Footer />
    </>
  );
}

export default App;
