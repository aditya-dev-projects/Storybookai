import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Rocket, Trees, Waves, Sparkles } from 'lucide-react';
import { Template } from '../types';
import { useTranslation } from '../context/LanguageContext';

interface TemplateCardProps {
  template: Template;
  featured?: boolean;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({ template, featured = false }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const getThemeConfig = (id: string) => {
    switch (id) {
      case 'space-explorer':
        return {
          gradient: 'from-[#0F172A] via-[#1E1B4B] to-[#311B92]',
          tag: 'Ages 5–10',
          icon: <Rocket className="w-5 h-5 text-[#F5A623]" />,
          badgeBg: 'bg-purple-900/60 text-purple-200 border-purple-500/30',
        };
      case 'jungle-guardian':
        return {
          gradient: 'from-[#064E3B] via-[#047857] to-[#0D9488]',
          tag: 'Ages 4–9',
          icon: <Trees className="w-5 h-5 text-[#F5A623]" />,
          badgeBg: 'bg-emerald-900/60 text-emerald-200 border-emerald-500/30',
        };
      case 'ocean-hero':
        return {
          gradient: 'from-[#0C4A6E] via-[#0284C7] to-[#0891B2]',
          tag: 'Ages 5–11',
          icon: <Waves className="w-5 h-5 text-[#F5A623]" />,
          badgeBg: 'bg-cyan-900/60 text-cyan-200 border-cyan-500/30',
        };
      default:
        return {
          gradient: 'from-[#1A1A2E] via-[#16213E] to-[#0F3460]',
          tag: 'Ages 3–12',
          icon: <Sparkles className="w-5 h-5 text-[#F5A623]" />,
          badgeBg: 'bg-amber-900/60 text-amber-200 border-amber-500/30',
        };
    }
  };

  const config = getThemeConfig(template.id);
  const isFeatured = featured || template.id === 'jungle-guardian';

  const localizedName = t(`templateData.${template.id}.name`);
  const name = localizedName !== `templateData.${template.id}.name` ? localizedName : template.name;

  const localizedDesc = t(`templateData.${template.id}.description`);
  const desc = localizedDesc !== `templateData.${template.id}.description` ? localizedDesc : template.description;

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`relative rounded-3xl overflow-hidden flex flex-col justify-between border transition-all duration-300 ${
        isFeatured
          ? 'border-[#E94560] shadow-[0_12px_40px_rgba(233,69,96,0.15)] scale-[1.02] z-10'
          : 'border-slate-800 hover:border-slate-700 shadow-xl'
      } bg-slate-900/80 backdrop-blur-xl`}
    >
      {isFeatured && (
        <div className="absolute top-0 right-0 px-3.5 py-1 rounded-bl-2xl bg-[#E94560] text-white font-heading font-semibold text-xs tracking-wider uppercase z-20 shadow-md">
          Featured
        </div>
      )}

      {/* Top Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={template.coverImage}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

        {/* Floating Badges */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md bg-slate-950/60 text-slate-200 border border-slate-700/50">
            {config.icon}
            {config.tag}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-7 flex flex-col flex-grow justify-between gap-6 text-white">
        <div>
          <h3 className="font-heading font-semibold text-xl sm:text-2xl tracking-tight mb-2">
            {name}
          </h3>
          <p className="text-sm text-slate-400 font-sans leading-relaxed line-clamp-3">
            {desc}
          </p>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => navigate(`/create/${template.id}`)}
          className="w-full py-3.5 px-5 rounded-full bg-[#E94560] hover:bg-[#D83A54] text-white font-heading font-semibold text-sm flex items-center justify-center gap-2 shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-200"
        >
          <span>{t('landing.startAdventure')}</span>
        </button>
      </div>
    </motion.div>
  );
};
