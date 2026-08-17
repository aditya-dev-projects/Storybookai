import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Instagram, Linkedin, Twitter, Mail, Heart } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-950 text-white pt-20 pb-12 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-slate-800/80">
          
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#E94560] flex items-center justify-center text-white shrink-0 shadow-sm">
                <BookOpen className="w-4 h-4 stroke-[2.2]" />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-white">
                eben<span className="font-light text-[#E94560]">build</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm font-sans leading-relaxed">
              {t('footer.tagline')}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#E94560] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#E94560] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#E94560] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Product */}
          <div>
            <h4 className="font-heading font-bold text-white text-base mb-5 uppercase tracking-wider text-xs opacity-70">
              {t('footer.productTitle')}
            </h4>
            <ul className="space-y-3 text-sm text-gray-400 font-sans">
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">{t('footer.howItWorks')}</a>
              </li>
              <li>
                <Link to="/templates" className="hover:text-white transition-colors">{t('footer.bookTemplates')}</Link>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">{t('footer.pricing')}</a>
              </li>
              <li>
                <Link to="/templates" className="hover:text-white transition-colors">{t('footer.previewExample')}</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h4 className="font-heading font-bold text-white text-base mb-5 uppercase tracking-wider text-xs opacity-70">
              {t('footer.supportTitle')}
            </h4>
            <ul className="space-y-3 text-sm text-gray-400 font-sans">
              <li>
                <a href="#faq" className="hover:text-white transition-colors">{t('footer.faq')}</a>
              </li>
              <li>
                <a href="mailto:support@ebenbuild.com" className="hover:text-white transition-colors">{t('footer.contactUs')}</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">{t('footer.privacyPolicy')}</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">{t('footer.termsOfService')}</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Language */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-base mb-5 uppercase tracking-wider text-xs opacity-70">
              {t('footer.contactTitle')}
            </h4>
            <p className="text-sm text-gray-400 font-sans">
              {t('footer.contactSub')}
            </p>
            <a
              href="mailto:support@ebenbuild.com"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E94560] hover:underline"
            >
              <Mail className="w-4 h-4" />
              <span>{t('footer.email')}</span>
            </a>
            <div className="pt-2">
              <LanguageToggle />
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-sans">
          <p>{t('footer.copyright')}</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">{t('footer.privacyPolicy')}</a>
            <a href="#" className="hover:text-gray-400 transition-colors">{t('footer.termsOfService')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
