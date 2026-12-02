import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';
import { ActiveRoute } from '../../types';

interface NavbarProps {
  currentRoute: ActiveRoute;
  onNavigateHome: () => void;
  onScrollTo: (sectionId: string) => void;
}

export const AneeshLogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <div
    className={`${className} rounded-xl bg-white/[0.08] border border-white/15 backdrop-blur-md flex items-center justify-center shadow-sm`}
  >
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
      <path d="M12 4L19.5 19.5H16.1L12 10.7L7.9 19.5H4.5L12 4Z" fill="#FFFFFF" />
      <circle cx="12" cy="17.5" r="1.7" fill="#3B82F6" />
    </svg>
  </div>
);

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigateHome,
  onScrollTo,
}) => {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (currentRoute !== 'home') return;

      const offset = 160;
      for (let i = agencyConfig.nav.length - 1; i >= 0; i--) {
        const el = document.getElementById(agencyConfig.nav[i].id);
        if (el && el.getBoundingClientRect().top <= offset) {
          setActiveId(agencyConfig.nav[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentRoute]);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    if (currentRoute !== 'home') {
      onNavigateHome();
      setTimeout(() => onScrollTo(id), 80);
    } else {
      onScrollTo(id);
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-2.5 bg-[#0A0B0F]/95 backdrop-blur-xl border-b border-white/[0.1]'
          : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Left: Brand */}
        <button
          onClick={() => handleLink('home')}
          className="flex items-center gap-2.5 text-left focus:outline-none min-h-[44px]"
          aria-label="Aneesh Leads Home"
        >
          <AneeshLogoMark className="w-9 h-9" />
          <div>
            <span className="font-display font-bold text-sm sm:text-base tracking-tight text-white block leading-none">
              {agencyConfig.brand}
            </span>
            <span className="text-[10px] tracking-[0.16em] uppercase text-slate-400 hidden sm:block mt-0.5">
              Design Studio
            </span>
          </div>
        </button>

        {/* Center: Frosted Navigation Pill (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 p-1 rounded-full glass-dark-subtle"
        >
          {agencyConfig.nav.map((item) => {
            const active = currentRoute === 'home' && activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleLink(item.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                  active ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="aneesh-nav-active"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white/[0.12] border border-white/15"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Primary Action + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleLink('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white btn-electric whitespace-nowrap"
          >
            <span>Get Your Website</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full glass-dark-subtle text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-4 mt-2.5 p-4 rounded-2xl glass-dark border border-white/15"
          >
            <div className="flex flex-col gap-1">
              {agencyConfig.nav.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleLink(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors min-h-[44px] ${
                    currentRoute === 'home' && activeId === item.id
                      ? 'bg-white/[0.12] text-white'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleLink('contact')}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl btn-electric text-sm font-semibold text-white min-h-[44px]"
              >
                <span>Get Your Website — ₹5,999</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
