import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, Menu, X, ArrowRight } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Automatically hide on scroll down (after 80px), show on scroll up
      if (currentScrollY > 80 && currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const isActive = (path: string) => location.pathname === path;

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pt-4 px-4 flex justify-center pointer-events-none transition-all duration-300 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0'
      }`}
    >
      <div
        className="pointer-events-auto w-full max-w-[900px] rounded-full bg-slate-900/80 backdrop-blur-2xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.25)] px-4 sm:px-6 py-3 flex items-center justify-between text-white"
      >
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full bg-[#E94560] flex items-center justify-center text-white shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-200">
            <BookOpen className="w-4 h-4 stroke-[2.2]" />
          </div>
          <span className="font-heading font-bold text-lg tracking-tight text-white">
            eben<span className="font-light text-[#E94560]">build</span>
          </span>
        </Link>

        {/* Center: Nav Links */}
        <nav className="hidden md:flex items-center gap-7 font-sans font-medium text-sm text-slate-300">
          <Link
            to="/"
            className={`transition-colors duration-200 hover:text-white ${
              isActive('/') ? 'text-white font-semibold' : ''
            }`}
          >
            {t('nav.home')}
          </Link>
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="transition-colors duration-200 hover:text-white"
          >
            {t('nav.howItWorks')}
          </button>
          <Link
            to="/templates"
            className={`transition-colors duration-200 hover:text-white ${
              isActive('/templates') ? 'text-white font-semibold' : ''
            }`}
          >
            {t('nav.templates')}
          </Link>
          <button
            onClick={() => scrollToSection('faq')}
            className="transition-colors duration-200 hover:text-white"
          >
            {t('nav.faq')}
          </button>
        </nav>

        {/* Right: Language Toggle & CTA */}
        <div className="flex items-center gap-3">
          <LanguageToggle />

          <Link
            to="/templates"
            className="hidden sm:inline-flex px-5 py-2 rounded-full bg-[#E94560] hover:bg-[#D83A54] text-white font-heading font-semibold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 transition-all duration-200 items-center gap-1.5"
          >
            <span>{t('nav.startCreating')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Panel */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto fixed inset-x-4 top-20 z-40 md:hidden rounded-3xl bg-slate-900/95 backdrop-blur-2xl border border-slate-800 shadow-2xl p-6 flex flex-col gap-4 text-center font-heading font-semibold text-base text-white animate-in fade-in slide-in-from-top-4 duration-300">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2.5 hover:text-[#E94560] transition-colors"
          >
            {t('nav.home')}
          </Link>
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="py-2.5 hover:text-[#E94560] transition-colors"
          >
            {t('nav.howItWorks')}
          </button>
          <Link
            to="/templates"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2.5 hover:text-[#E94560] transition-colors"
          >
            {t('nav.templates')}
          </Link>
          <button
            onClick={() => scrollToSection('faq')}
            className="py-2.5 hover:text-[#E94560] transition-colors"
          >
            {t('nav.faq')}
          </button>
          <Link
            to="/templates"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3 rounded-full bg-[#E94560] text-white text-center font-semibold shadow-md mt-2 flex items-center justify-center gap-2"
          >
            <span>{t('nav.startCreating')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
};
