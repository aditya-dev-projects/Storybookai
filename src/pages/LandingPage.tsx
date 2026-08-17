import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Check, X } from 'lucide-react';
import { TEMPLATES } from '../lib/templates';
import { TemplateCard } from '../components/TemplateCard';
import { FAQItem } from '../components/FAQItem';
import { PricingCard } from '../components/PricingCard';
import { StepCard } from '../components/StepCard';
import { FeatureCard } from '../components/FeatureCard';
import { useTranslation } from '../context/LanguageContext';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const [recentOrder, setRecentOrder] = useState<{ id: string; childName: string } | null>(null);

  useEffect(() => {
    // Check for recent order in localStorage
    const keys = Object.keys(localStorage);
    const orderKeys = keys.filter(k => k.startsWith('order_'));
    if (orderKeys.length > 0) {
      const lastKey = orderKeys[orderKeys.length - 1];
      const raw = localStorage.getItem(lastKey);
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          if (parsed.id && parsed.childDetails?.name) {
            setRecentOrder({
              id: parsed.id,
              childName: parsed.childDetails.name,
            });
          }
        } catch (e) {}
      }
    }

    // Scroll handler if state passed
    if (location.state && (location.state as any).scrollTo) {
      const targetId = (location.state as any).scrollTo;
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location]);

  return (
    <div className="space-y-0 pb-0 overflow-hidden font-sans">
      
      {/* RECENT ORDER BANNER (If previous book exists) */}
      {recentOrder && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-40 bg-slate-900 text-white py-2 px-6 rounded-full shadow-2xl border border-slate-700 text-center max-w-lg w-[calc(100%-2rem)]">
          <div className="flex items-center justify-between gap-3 text-xs sm:text-sm font-heading font-medium">
            <span className="flex items-center gap-1.5 truncate">
              <Sparkles className="w-4 h-4 text-[#F5A623] shrink-0" />
              <span className="truncate">{t('landing.recentOrderBanner', { childName: recentOrder.childName })}</span>
            </span>
            <button
              onClick={() => navigate(`/preview/${recentOrder.id}`)}
              className="px-3.5 py-1 rounded-full bg-[#E94560] text-white hover:bg-[#D83A54] text-xs font-semibold transition-all shrink-0"
            >
              {t('landing.viewBook')}
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          SECTION 1: HERO
          ========================================================================= */}
      <section className="relative min-h-[90vh] bg-slate-950 text-white pt-36 pb-28 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden">
        
        {/* Subtle Ambient Radial Lighting */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#E94560]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center z-10">
          
          {/* Left Side (60%) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8 text-center lg:text-left"
          >
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 text-xs sm:text-sm font-medium">
              <span>{t('landing.heroBadge')}</span>
            </div>

            {/* H1 */}
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-[68px] text-white leading-[1.1] tracking-tight">
              {t('landing.heroTitle')}
            </h1>

            {/* Subheading */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-sans leading-relaxed font-normal">
              {t('landing.heroSubtitle')}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => navigate('/templates')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#E94560] hover:bg-[#D83A54] text-white font-heading font-semibold text-base sm:text-lg shadow-lg shadow-[#E94560]/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span>{t('landing.createBookCta')}</span>
              </button>

              <a
                href="#how-it-works"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-900/60 hover:bg-slate-800 text-slate-200 font-heading font-medium text-base border border-slate-700/80 transition-all flex items-center justify-center gap-2"
              >
                <span>{t('landing.seeHowItWorks')}</span>
              </a>
            </div>

            {/* Trust Badges Row */}
            <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3.5 text-xs sm:text-sm font-medium text-slate-300">
              <span className="px-4 py-2 rounded-full bg-slate-900/80 border border-slate-800">
                {t('landing.trustBadge1')}
              </span>
              <span className="px-4 py-2 rounded-full bg-slate-900/80 border border-slate-800">
                {t('landing.trustBadge2')}
              </span>
              <span className="px-4 py-2 rounded-full bg-slate-900/80 border border-slate-800">
                {t('landing.trustBadge3')}
              </span>
            </div>
          </motion.div>

          {/* Right Side (40%) — Book Mockup + Stat Chips */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              
              {/* Floating Book Card */}
              <div className="animate-float relative aspect-[4/5] w-full rounded-3xl overflow-hidden bg-slate-900/90 border border-slate-800 p-3 shadow-2xl">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-950">
                  <img
                    src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop"
                    alt="EbenBuild Book Mockup"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute bottom-6 inset-x-6 text-white space-y-1.5">
                    <span className="px-3 py-1 rounded-full bg-[#E94560] text-xs font-semibold uppercase tracking-wider">
                      Space Explorer
                    </span>
                    <h3 className="font-heading font-bold text-2xl tracking-tight">Leo's Cosmic Mission</h3>
                    <p className="text-xs text-slate-300 font-sans">8 Pages • Personalised Illustrated Book</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 2: THE PROBLEM (STORYTELLING)
          ========================================================================= */}
      <section className="bg-[#FAFAFC] py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-heading font-semibold uppercase tracking-widest text-[#E94560] bg-[#FFF1F2] px-4 py-1.5 rounded-full border border-rose-100">
              {t('landing.problemBadge')}
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl text-slate-900 tracking-tight">
              {t('landing.problemHeading')}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed font-normal">
              {t('landing.problemBody')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              title={t('landing.card1Title')}
              description={t('landing.card1Desc')}
              icon={<X className="w-5 h-5 text-slate-400" />}
              variant="problem"
            />
            <FeatureCard
              title={t('landing.card2Title')}
              description={t('landing.card2Desc')}
              icon={<X className="w-5 h-5 text-slate-400" />}
              variant="problem"
            />
            <FeatureCard
              title={t('landing.card3Title')}
              description={t('landing.card3Desc')}
              icon={<Check className="w-5 h-5 text-[#E94560]" />}
              variant="solution"
            />
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: HOW IT WORKS
          ========================================================================= */}
      <section id="how-it-works" className="bg-slate-950 text-white py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-heading font-semibold uppercase tracking-widest text-slate-300 bg-slate-900 px-4 py-1.5 rounded-full border border-slate-800">
              {t('landing.hiwBadge')}
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
              {t('landing.hiwHeading')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <StepCard
              stepNumber={1}
              icon="🌍"
              title={t('landing.step1Title')}
              description={t('landing.step1Desc')}
            />
            <StepCard
              stepNumber={2}
              icon="👦"
              title={t('landing.step2Title')}
              description={t('landing.step2Desc')}
            />
            <StepCard
              stepNumber={3}
              icon="✨"
              title={t('landing.step3Title')}
              description={t('landing.step3Desc')}
            />
            <StepCard
              stepNumber={4}
              icon="📦"
              title={t('landing.step4Title')}
              description={t('landing.step4Desc')}
              isLast={true}
            />
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4: WHAT'S INSIDE THE BOOK
          ========================================================================= */}
      <section className="bg-[#FAFAFC] py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Feature Checklist */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-heading font-semibold uppercase tracking-widest text-[#E94560] bg-[#FFF1F2] px-4 py-1.5 rounded-full border border-rose-100">
                {t('landing.insideBadge')}
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                {t('landing.insideHeading')}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                t('landing.feature1'),
                t('landing.feature2'),
                t('landing.feature3'),
                t('landing.feature4'),
                t('landing.feature5'),
                t('landing.feature6'),
                t('landing.feature7'),
                t('landing.feature8'),
              ].map((feat, i) => (
                <div key={i} className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
                  <div className="w-5 h-5 rounded-full bg-[#FFF1F2] text-[#E94560] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="text-sm font-medium text-slate-800 font-sans leading-tight">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Animated Page-Flip Mockup (Pure CSS Layered Cards) */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/3] flex items-center justify-center">
              
              {/* Page 3 (Background Layer) */}
              <div className="absolute w-80 sm:w-96 aspect-[4/3] rounded-3xl bg-slate-900 p-5 text-white shadow-xl rotate-6 translate-x-6 transition-transform hover:rotate-12 duration-500 border border-slate-800">
                <div className="w-full h-full rounded-2xl bg-slate-950 p-4 flex flex-col justify-between">
                  <span className="text-xs font-semibold text-slate-400">Page 3 • The Discovery</span>
                  <p className="text-xs text-slate-300 italic font-serif">"The fallen star glowed gently in the starlight..."</p>
                </div>
              </div>

              {/* Page 2 (Middle Layer) */}
              <div className="absolute w-80 sm:w-96 aspect-[4/3] rounded-3xl bg-slate-900 p-5 text-white shadow-xl -rotate-3 -translate-x-3 transition-transform hover:-rotate-6 duration-500 border border-slate-800">
                <div className="w-full h-full rounded-2xl bg-slate-950 p-4 flex flex-col justify-between">
                  <span className="text-xs font-semibold text-slate-400">Page 2 • The Journey Begins</span>
                  <p className="text-xs text-slate-300 italic font-serif">"Deep inside the whispering rainforest..."</p>
                </div>
              </div>

              {/* Page 1 (Top Featured Layer) */}
              <div className="relative w-80 sm:w-96 aspect-[4/3] rounded-3xl bg-slate-900 p-6 text-white shadow-2xl border-2 border-slate-700 rotate-0 transition-transform duration-500 hover:scale-105">
                <div className="w-full h-full rounded-2xl bg-slate-950 p-5 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold uppercase tracking-wider bg-slate-800 px-3 py-1 rounded-full text-slate-300">Page 1 • Introduction</span>
                    <Sparkles className="w-4 h-4 text-[#F5A623]" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-heading font-bold text-xl tracking-tight">The Hero Awakens</h4>
                    <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                      "Once upon a starry night, the galaxy awaited a brave leader..."
                    </p>
                  </div>
                  <div className="flex justify-between items-center text-[11px] text-slate-400 border-t border-slate-800 pt-2 font-sans">
                    <span>Full Illustration</span>
                    <span>8.5" x 8.5" Square Format</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 5: TEMPLATES PREVIEW
          ========================================================================= */}
      <section className="bg-slate-950 py-28 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-heading font-semibold uppercase tracking-widest text-slate-300 bg-slate-900 px-4 py-1.5 rounded-full border border-slate-800">
              {t('landing.templatesBadge')}
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
              {t('landing.templatesHeading')}
            </h2>
            <p className="text-base sm:text-lg text-slate-400 font-sans leading-relaxed">
              {t('landing.templatesSubtext')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEMPLATES.map((tmpl) => (
              <TemplateCard key={tmpl.id} template={tmpl} />
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 6: FOR PARENTS (TRUST SECTION)
          ========================================================================= */}
      <section className="bg-[#FAFAFC] py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-heading font-semibold uppercase tracking-widest text-[#E94560] bg-[#FFF1F2] px-4 py-1.5 rounded-full border border-rose-100">
              {t('landing.parentsBadge')}
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl text-slate-900 tracking-tight">
              {t('landing.parentsHeading')}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed">
              {t('landing.parentsSubtext')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              title={t('landing.parentCard1Title')}
              description={t('landing.parentCard1Desc')}
              variant="parent"
            />
            <FeatureCard
              title={t('landing.parentCard2Title')}
              description={t('landing.parentCard2Desc')}
              variant="parent"
            />
            <FeatureCard
              title={t('landing.parentCard3Title')}
              description={t('landing.parentCard3Desc')}
              variant="parent"
            />
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 7: PRICING
          ========================================================================= */}
      <section id="pricing" className="bg-slate-950 text-white py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-heading font-semibold uppercase tracking-widest text-slate-300 bg-slate-900 px-4 py-1.5 rounded-full border border-slate-800">
              {t('landing.pricingBadge')}
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight">
              {t('landing.pricingHeading')}
            </h2>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Free Digital Tier */}
            <PricingCard
              title={t('landing.freeTitle')}
              price={t('landing.freePrice')}
              includes={[
                t('landing.freeInc1'),
                t('landing.freeInc2'),
                t('landing.freeInc3'),
                t('landing.freeInc4'),
              ]}
              excludes={[t('landing.freeExc1')]}
              ctaText={t('landing.freeCta')}
              onSelect={() => navigate('/templates')}
            />

            {/* Premium Hardcover Tier */}
            <PricingCard
              title={t('landing.premiumTitle')}
              price={t('landing.premiumPrice')}
              badge={t('landing.premiumBadge')}
              highlighted={true}
              includes={[
                t('landing.premiumInc1'),
                t('landing.premiumInc2'),
                t('landing.premiumInc3'),
                t('landing.premiumInc4'),
                t('landing.premiumInc5'),
              ]}
              ctaText={t('landing.premiumCta')}
              onSelect={() => navigate('/templates')}
            />
          </div>

          <p className="text-center text-sm text-slate-400 font-sans">
            {t('landing.pricingFooter')}
          </p>

        </div>
      </section>

      {/* =========================================================================
          SECTION 8: FAQ
          ========================================================================= */}
      <section id="faq" className="bg-[#FAFAFC] py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <div className="text-center space-y-4">
            <span className="text-xs font-heading font-semibold uppercase tracking-widest text-[#E94560] bg-[#FFF1F2] px-4 py-1.5 rounded-full border border-rose-100">
              {t('landing.faqBadge')}
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-5xl text-slate-900 tracking-tight">
              {t('landing.faqHeading')}
            </h2>
          </div>

          <div className="space-y-4">
            {(Array.isArray(t('landing.faqs')) ? t('landing.faqs') : []).map((faq: { q: string; a: string }, idx: number) => (
              <FAQItem
                key={idx}
                question={faq.q}
                answer={faq.a}
                defaultOpen={true}
              />
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 9: FINAL CTA
          ========================================================================= */}
      <section className="bg-gradient-to-r from-[#E94560] to-[#F5A623] py-24 px-4 sm:px-6 lg:px-8 text-white text-center relative overflow-hidden">
        
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <h2 className="font-heading font-bold text-4xl sm:text-6xl text-white tracking-tight">
            {t('landing.ctaHeading')}
          </h2>

          <p className="text-base sm:text-xl text-white/95 max-w-2xl mx-auto font-sans leading-relaxed font-normal">
            {t('landing.ctaSubtext')}
          </p>

          <div className="pt-4">
            <button
              onClick={() => navigate('/templates')}
              className="px-10 py-5 rounded-full bg-white text-slate-900 hover:bg-slate-50 font-heading font-semibold text-lg sm:text-xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-300 inline-flex items-center gap-2"
            >
              <span>{t('landing.ctaButton')}</span>
            </button>
          </div>

          <p className="text-xs sm:text-sm text-white/80 font-sans">
            {t('landing.ctaNote')}
          </p>
        </div>

      </section>

    </div>
  );
};
