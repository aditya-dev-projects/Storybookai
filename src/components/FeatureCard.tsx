import React from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  emoji?: string;
  variant?: 'problem' | 'solution' | 'parent';
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  icon,
  emoji,
  variant = 'solution',
}) => {
  let containerStyle = 'bg-white border-slate-200/80 hover:border-slate-300 text-slate-900 shadow-[0_2px_15px_rgba(0,0,0,0.02)]';
  if (variant === 'problem') {
    containerStyle = 'bg-slate-50/80 border-slate-200 text-slate-900';
  } else if (variant === 'solution') {
    containerStyle = 'bg-white border-[#E94560]/30 shadow-[0_4px_25px_rgba(233,69,96,0.06)] hover:border-[#E94560] text-slate-900';
  } else if (variant === 'parent') {
    containerStyle = 'bg-white border-slate-200/80 hover:border-slate-300 shadow-[0_4px_20px_rgba(0,0,0,0.03)] text-slate-900';
  }

  return (
    <div className={`p-8 sm:p-9 rounded-3xl border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${containerStyle}`}>
      <div>
        <div className="flex items-center gap-3.5 mb-4">
          {emoji && <span className="text-2xl">{emoji}</span>}
          {icon && <div className="text-xl text-[#E94560]">{icon}</div>}
          <h3 className="font-heading font-semibold text-lg sm:text-xl text-slate-900 tracking-tight">{title}</h3>
        </div>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans font-normal">
          {description}
        </p>
      </div>
    </div>
  );
};
