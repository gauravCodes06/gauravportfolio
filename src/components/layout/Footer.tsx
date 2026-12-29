import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { profile } from '../../data';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#1E3A46] bg-[#00171F] text-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8 sm:pb-12 lg:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1E3A46] bg-[#06242E] font-mono text-xs font-semibold text-[#FFC107]">
                GM
              </span>
              <span className="text-base font-semibold tracking-tight text-[#FFFFFF]">
                {profile.name}
              </span>
            </div>
            <p className="mt-3 text-sm text-[#CBD5E1] leading-relaxed">
              Building Ideas. Engineering Possibilities. Personal developer portfolio focused on
              AI, full-stack web engineering, Android, and practical problem solving.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFC107]">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li>
                  <Link to="/#about" className="transition-colors hover:text-[#FFFFFF]">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/#projects" className="transition-colors hover:text-[#FFFFFF]">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link to="/#achievements" className="transition-colors hover:text-[#FFFFFF]">
                    Highlights
                  </Link>
                </li>
                <li>
                  <Link to="/#contact" className="transition-colors hover:text-[#FFFFFF]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFC107]">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#FFFFFF]"
                  >
                    <Linkedin className="h-4 w-4 text-[#FFC107]" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                {profile.githubUrl ? (
                  <li>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#FFFFFF]"
                    >
                      <Github className="h-4 w-4 text-[#FFC107]" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </li>
                ) : (
                  <li className="inline-flex items-center gap-2 text-[#CBD5E1]/70">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub (configurable)</span>
                  </li>
                )}
                {profile.emailConfigured ? (
                  <li>
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#FFFFFF]"
                    >
                      <Mail className="h-4 w-4 text-[#FFC107]" aria-hidden="true" />
                      <span>Email</span>
                    </a>
                  </li>
                ) : (
                  <li className="inline-flex items-center gap-2 text-[#CBD5E1]/70">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email (configurable)</span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#1E3A46] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#CBD5E1]">
            © {year} {profile.name}. Built with React, TypeScript, Tailwind CSS &amp; FastAPI.
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1E3A46] bg-[#06242E] px-3.5 py-1.5 text-xs text-[#CBD5E1] transition-colors hover:border-[#FFC107] hover:text-[#FFFFFF] sm:mr-40"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#FFC107]" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
