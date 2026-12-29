import { useState } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';
import { profile } from './data';
import { checkResumeAvailability } from './services/api';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { AskGauravAI } from './components/ai/AskGauravAI';
import { HomePage, type PortfolioSection } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

function resolveSectionFromHash(hash: string): PortfolioSection {
  const clean = hash.replace(/^#/, '').toLowerCase();
  if (clean === 'about') return 'about';
  if (clean === 'achievements' || clean === 'highlights') return 'achievements';
  if (clean === 'skills') return 'skills';
  if (clean === 'projects' || clean === 'github') return 'projects';
  if (clean === 'experience' || clean === 'journey' || clean === 'certifications') {
    return 'experience';
  }
  if (clean === 'gallery') return 'gallery';
  if (clean === 'contact') return 'contact';
  return 'home';
}

function PortfolioShell() {
  const [resumeNotice, setResumeNotice] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const activeSection = resolveSectionFromHash(location.hash);

  const handleSelectSection = (section: PortfolioSection) => {
    const target = section === 'home' ? '/' : `/#${section}`;
    navigate(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeClick = async () => {
    const exists = await checkResumeAvailability(profile.resumeUrl);
    if (exists) {
      const link = document.createElement('a');
      link.href = profile.resumeUrl;
      link.download = 'Gaurav-Mali-Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setResumeNotice(true);
  };

  return (
    <>
      <ScrollToTop />
      <div className="flex min-h-svh flex-col bg-[#FFFFFF] text-[#00171F]">
        <a
          href="#main-content"
          className="sr-only-safe focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#FFC107] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#00171F]"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          onResumeClick={() => void handleResumeClick()}
        />

        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  activeSection={activeSection}
                  onSelectSection={handleSelectSection}
                  onResumeClick={() => void handleResumeClick()}
                />
              }
            />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>

        <Footer />
        <AskGauravAI />

        {/* Honest notice when real Resume PDF hasn't been supplied yet */}
        {resumeNotice ? (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-20 left-5 right-5 z-50 mx-auto flex max-w-md items-start gap-3 rounded-2xl border border-[#F59E0B]/70 bg-[#FFFFFF] p-4 shadow-2xl shadow-slate-900/10 sm:left-5 sm:right-auto"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#92400E]" aria-hidden="true" />
            <div className="flex-1 text-xs leading-relaxed text-[#00171F]">
              <p className="font-semibold text-[#92400E]">Resume PDF not yet uploaded</p>
              <p className="mt-1 text-[#5E6472]">
                Place your real PDF at{' '}
                <code className="font-mono text-[#00171F]">
                  public/resume/Gaurav-Mali-Resume.pdf
                </code>{' '}
                to enable direct downloads.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setResumeNotice(false)}
              aria-label="Dismiss resume notice"
              className="rounded-lg p-1 text-[#5E6472] hover:text-[#00171F]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </div>
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <PortfolioShell />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
