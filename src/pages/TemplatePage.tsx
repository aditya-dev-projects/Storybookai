import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, BookOpen, Rocket, Trees, Waves, Compass, Star, Smile } from 'lucide-react';
import { TEMPLATES } from '../lib/templates';
import { Template } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const TemplatePage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [selectedGenre, setSelectedGenre] = useState<string>('all');

  const filteredTemplates = selectedGenre === 'all'
    ? TEMPLATES
    : TEMPLATES.filter((t) => t.genre.toLowerCase() === selectedGenre.toLowerCase());

  const getGenreBadge = (genre: string) => {
    switch (genre.toLowerCase()) {
      case 'space':
        return {
          label: t('templatesPage.badges.space'),
          bg: 'bg-purple-100 text-purple-700 border-purple-200',
          icon: <Rocket className="w-4 h-4" />,
        };
      case 'jungle':
        return {
          label: t('templatesPage.badges.jungle'),
          bg: 'bg-emerald-100 text-emerald-700 border-emerald-200',
          icon: <Trees className="w-4 h-4" />,
        };
      case 'ocean':
        return {
          label: t('templatesPage.badges.ocean'),
          bg: 'bg-cyan-100 text-cyan-700 border-cyan-200',
          icon: <Waves className="w-4 h-4" />,
        };
      default:
        return {
          label: t('templatesPage.badges.magic'),
          bg: 'bg-amber-100 text-amber-700 border-amber-200',
          icon: <BookOpen className="w-4 h-4" />,
        };
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-soft text-secondary font-heading font-bold text-xs shadow-sm">
          <Sparkles className="w-4 h-4" />
          <span>{t('templatesPage.badge')}</span>
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-warm-text tracking-tight">
          {t('templatesPage.title')}
        </h1>
        <p className="text-warm-muted text-base sm:text-lg leading-relaxed">
          {t('templatesPage.subtitle')}
        </p>
      </div>

      {/* Genre Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {[
          { id: 'all', label: t('templatesPage.tabs.all'), icon: <Compass className="w-4 h-4" /> },
          { id: 'space', label: t('templatesPage.tabs.space'), icon: <Rocket className="w-4 h-4" /> },
          { id: 'jungle', label: t('templatesPage.tabs.jungle'), icon: <Trees className="w-4 h-4" /> },
          { id: 'ocean', label: t('templatesPage.tabs.ocean'), icon: <Waves className="w-4 h-4" /> },
        ].map((tab) => {
          const active = selectedGenre === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedGenre(tab.id)}
              className={`px-5 py-2.5 rounded-2xl font-heading font-semibold text-sm flex items-center gap-2 transition-all duration-200 shadow-sm ${
                active
                  ? 'bg-primary text-white shadow-playful scale-105'
                  : 'bg-white text-warm-muted border border-warm-border hover:border-primary/40 hover:text-warm-text'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3 Columns Desktop / 1 Column Mobile Template Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTemplates.map((template: Template) => {
          const badge = getGenreBadge(template.genre);

          const localizedName = t(`templateData.${template.id}.name`);
          const templateName = localizedName !== `templateData.${template.id}.name` ? localizedName : template.name;

          const localizedDesc = t(`templateData.${template.id}.description`);
          const templateDesc = localizedDesc !== `templateData.${template.id}.description` ? localizedDesc : template.description;

          const localizedMood = t(`templateData.${template.id}.mood`);
          const templateMood = localizedMood !== `templateData.${template.id}.mood` ? localizedMood : (template.mood || '');

          return (
            <motion.div
              key={template.id}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={() => navigate(`/create/${template.id}`)}
              className="soft-card group overflow-hidden flex flex-col justify-between bg-white rounded-3xl border border-warm-border shadow-soft hover:shadow-playful cursor-pointer transition-all"
            >
              <div>
                {/* Large Cover Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-tr from-primary-soft via-secondary-soft to-accent-soft">
                  <img
                    src={template.coverImage}
                    alt={templateName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Badges */}
                  <div className="absolute top-4 left-4">
                    <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-heading font-bold border backdrop-blur-md shadow-sm ${badge.bg}`}>
                      {badge.icon}
                      {badge.label}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1.5 rounded-full bg-black/60 text-white text-xs font-heading font-semibold backdrop-blur-md">
                      {t('templatesPage.pagesCount')}
                    </span>
                  </div>

                  {/* Title overlay */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h2 className="font-heading font-bold text-2xl drop-shadow-md">
                      {templateName}
                    </h2>
                  </div>
                </div>

                {/* Card Content Details */}
                <div className="p-6 space-y-4">
                  {/* Mood Tag */}
                  {templateMood && (
                    <div className="flex items-center gap-2 text-xs font-heading font-bold text-primary bg-primary-soft/50 px-3 py-1.5 rounded-xl w-fit">
                      <Smile className="w-3.5 h-3.5" />
                      <span>{t('templatesPage.moodLabel', { mood: templateMood })}</span>
                    </div>
                  )}

                  <p className="text-sm text-warm-muted leading-relaxed">
                    {templateDesc}
                  </p>

                  {/* Story Structure Preview Summary */}
                  <div className="pt-2 space-y-2 border-t border-warm-border">
                    <span className="text-xs font-heading font-bold uppercase tracking-wider text-warm-text flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                      <span>{t('templatesPage.storyArcHighlights')}</span>
                    </span>
                    <ul className="text-xs text-warm-muted space-y-1 pl-2">
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                        <span>{t('templatesPage.arc1')}</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <span>{t('templatesPage.arc2')}</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-hover shrink-0" />
                        <span>{t('templatesPage.arc3')}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Card Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/create/${template.id}`);
                  }}
                  className="w-full py-3.5 px-4 rounded-2xl bg-secondary hover:bg-secondary-hover text-white font-heading font-bold text-sm flex items-center justify-center gap-2 shadow-teal-glow transition-all group-hover:bg-primary group-hover:shadow-playful"
                >
                  <span>{t('templatesPage.chooseTemplateBtn', { name: templateName })}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
};

