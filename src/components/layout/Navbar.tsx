import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { profile } from '../../data';
import type { PortfolioSection } from '../../pages/HomePage';

const navLinks: { id: PortfolioSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Highlights' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Journey' },
  { id: 'gallery', label: 'Gallery' },
];

interface NavbarProps {
  activeSection: PortfolioSection;
  onSelectSection: (section: PortfolioSection) => void;
  onResumeClick: () => void;
}

export function Navbar({
  activeSection,
  onSelectSection,
  onResumeClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const currentTab: PortfolioSection = !isHome
    ? location.pathname.startsWith('/projects/')
      ? 'projects'
      : 'home'
    : activeSection;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: PortfolioSection) => {
    setMobileOpen(false);
    onSelectSection(id);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FFFFFF]/94 backdrop-blur-md'
          : 'bg-[#FFFFFF]/78 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-2 px-4 sm:px-8 lg:h-[68px] lg:px-10">
        {/* Bold uppercase wordmark */}
        <Link
          to="/"
          onClick={() => handleNavClick('home')}
          className="group flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-[0.12em] text-[#00171F] sm:gap-2.5 sm:text-lg sm:tracking-[0.16em] lg:gap-2 lg:text-sm"
        >
          <span>{profile.displayName}</span>
          <span
            className="h-2 w-2 rounded-full bg-[#FFC107] transition-transform group-hover:scale-125 lg:h-1.5 lg:w-1.5"
            aria-hidden="true"
          />
        </Link>

        {/* Centered clean single-word tabs */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                  isActive ? 'text-[#00171F]' : 'text-[#5E6472] hover:text-[#00171F]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-4 bottom-0.5 h-[2px] rounded-full bg-[#FFC107]"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Right compact CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#FFC107] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#00171F] transition-colors hover:bg-[#E5AD06]"
          >
            <span>Contact</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Mobile / Tablet Contact CTA + menu button */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="group inline-flex min-h-[40px] items-center gap-1 rounded-full bg-[#FFC107] px-3.5 py-2 text-xs font-semibold tracking-wide text-[#00171F] transition-colors hover:bg-[#E5AD06] sm:min-h-[44px] sm:gap-1.5 sm:px-5 sm:text-sm"
          >
            <span>Contact</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4"
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFFBF0] text-[#00171F] sm:h-12 sm:w-12"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile-only always-visible centered horizontal tab bar (desktop unchanged) */}
      <nav
        aria-label="Mobile section tabs"
        className="no-scrollbar overflow-x-auto border-t border-[#E2E8F0]/70 bg-[#FFFFFF]/95 py-2.5 lg:hidden"
      >
        <div className="mx-auto flex w-max items-center gap-1.5 px-4 sm:gap-2">
          {navLinks.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap px-3.5 py-2.5 text-[15px] font-medium tracking-wide transition-colors sm:px-4 sm:text-base ${
                  isActive ? 'font-semibold text-[#00171F]' : 'text-[#5E6472]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    className="absolute inset-x-3.5 bottom-0.5 h-[3px] rounded-full bg-[#FFC107] sm:inset-x-4"
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Full-width hairline + live 2px scroll-progress bar */}
      <div className="relative h-px w-full bg-[#E2E8F0]">
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="absolute inset-x-0 -top-[0.5px] h-[2px] bg-gradient-to-r from-[#FFC107] via-[#B45309] to-[#FFC107]"
          aria-hidden="true"
        />
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav-menu"
          className="border-b border-[#E2E8F0] bg-[#FFFFFF] px-5 py-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#B45309] font-semibold'
                      : 'text-[#5E6472] hover:bg-[#FFFBF0] hover:text-[#00171F]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#FFC107] px-4 text-sm font-semibold text-[#00171F]"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onResumeClick();
              }}
              className="mt-1 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFBF0] px-4 text-sm font-medium text-[#5E6472]"
            >
              Download Resume
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
