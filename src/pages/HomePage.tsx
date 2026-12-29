import { AnimatePresence, motion } from 'framer-motion';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Achievements } from '../components/sections/Achievements';
import { Skills } from '../components/sections/Skills';
import { Projects } from '../components/sections/Projects';
import { Experience } from '../components/sections/Experience';
import { Gallery } from '../components/sections/Gallery';
import { Contact } from '../components/sections/Contact';

export type PortfolioSection =
  | 'home'
  | 'about'
  | 'achievements'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'gallery'
  | 'contact';

interface HomePageProps {
  activeSection: PortfolioSection;
  onSelectSection: (section: PortfolioSection) => void;
  onResumeClick: () => void;
}

export function HomePage({
  activeSection,
  onSelectSection,
  onResumeClick,
}: HomePageProps) {
  return (
    <main id="main-content" className="min-h-[calc(100svh-68px)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 12, scale: 0.995 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.995 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {activeSection === 'home' ? (
            <Hero
              onExploreClick={() => onSelectSection('projects')}
              onContactClick={() => onSelectSection('contact')}
              onGithubClick={() => onSelectSection('projects')}
              onResumeClick={onResumeClick}
            />
          ) : null}

          {activeSection === 'about' ? <About /> : null}

          {activeSection === 'achievements' ? <Achievements /> : null}

          {activeSection === 'skills' ? <Skills /> : null}

          {activeSection === 'projects' ? <Projects /> : null}

          {activeSection === 'experience' ? <Experience /> : null}

          {activeSection === 'gallery' ? <Gallery /> : null}

          {activeSection === 'contact' ? (
            <Contact onResumeClick={onResumeClick} />
          ) : null}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
