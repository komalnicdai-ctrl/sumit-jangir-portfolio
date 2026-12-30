import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS, SITE_CONFIG } from '../data/portfolio';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  activeSection: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onCvClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  theme,
  onToggleTheme,
  onCvClick,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--bg-nav)] backdrop-blur-md border-b border-line shadow-[0_8px_30px_-20px_rgba(16,18,24,0.2)]'
          : 'bg-[var(--bg-hero)]/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-4">
        {/* Left: Custom SJ Monogram Logo */}
        <a
          href="#home"
          aria-label={`${SITE_CONFIG.fullName} — Home`}
          className="shrink-0 focus-visible:outline-offset-4"
        >
          <Logo size="md" showSubtitle />
        </a>

        {/* Center: Desktop Navigation with animated crimson underline */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-3.5 py-2 text-[14.5px] font-medium transition-colors rounded-lg ${
                  isActive ? 'text-ink font-semibold' : 'text-body hover:text-ink'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-3.5 right-3.5 bottom-0.5 h-[2.5px] rounded-full bg-[#E50914]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Download CV */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          {SITE_CONFIG.cv.isAvailable && SITE_CONFIG.cv.url ? (
            <a
              href={SITE_CONFIG.cv.url}
              download={SITE_CONFIG.cv.fileName}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E50914] hover:bg-[#B80012] text-white text-[13.5px] font-semibold shadow-[0_8px_22px_-8px_rgba(229,9,20,0.55)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Download CV</span>
              <Download className="w-4 h-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onCvClick}
              title="CV coming soon"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E50914] hover:bg-[#B80012] text-white text-[13.5px] font-semibold shadow-[0_8px_22px_-8px_rgba(229,9,20,0.55)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Download CV</span>
              <Download className="w-4 h-4" />
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden w-10 h-10 rounded-full border border-line bg-white/80 dark:bg-[#151D28] text-ink flex items-center justify-center hover:border-[#E50914]/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-line bg-[var(--bg-primary)] shadow-xl"
          >
            <div className="max-w-[1280px] mx-auto px-5 py-5 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-xl text-[15px] font-medium flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-[#E50914]/10 text-[#E50914] font-semibold'
                        : 'text-ink hover:bg-gray-100 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#E50914]" />}
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-line">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onCvClick();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#E50914] hover:bg-[#B80012] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Download CV (Coming Soon)</span>
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
