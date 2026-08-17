import React from 'react';
import { Check, X, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PricingCardProps {
  title: string;
  price: string;
  badge?: string;
  highlighted?: boolean;
  includes: string[];
  excludes?: string[];
  ctaText: string;
  onSelect?: () => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  badge,
  highlighted = false,
  includes,
  excludes = [],
  ctaText,
  onSelect,
}) => {
  const navigate = useNavigate();

  const handleCta = () => {
    if (onSelect) {
      onSelect();
    } else {
      navigate('/templates');
    }
  };

  return (
    <div
      className={`relative rounded-3xl p-8 sm:p-10 transition-all duration-300 flex flex-col justify-between ${
        highlighted
          ? 'bg-slate-900 text-white border-2 border-[#E94560] shadow-[0_16px_50px_rgba(233,69,96,0.15)] scale-[1.02]'
          : 'bg-slate-900/60 backdrop-blur-xl text-white border border-slate-700/60 hover:border-slate-600 shadow-xl'
      }`}
    >
      {badge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#E94560] text-white font-heading font-semibold text-xs tracking-wide shadow-md flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 fill-white" />
          <span>{badge}</span>
        </div>
      )}

      <div>
        <h3 className="font-heading font-semibold text-xl sm:text-2xl tracking-tight mb-2">{title}</h3>
        <div className="flex items-baseline gap-1 my-5">
          <span className="font-heading font-bold text-4xl sm:text-5xl tracking-tight">{price}</span>
        </div>

        <div className="w-full h-px bg-slate-800 my-6" />

        <ul className="space-y-4 text-sm sm:text-base font-sans">
          {includes.map((inc, i) => (
            <li key={i} className="flex items-center gap-3.5">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${highlighted ? 'bg-[#E94560] text-white' : 'bg-slate-800 text-slate-300'}`}>
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              </div>
              <span className="text-slate-200 font-normal">{inc}</span>
            </li>
          ))}

          {excludes.map((exc, i) => (
            <li key={i} className="flex items-center gap-3.5 opacity-40">
              <div className="w-5 h-5 rounded-full bg-slate-800/60 flex items-center justify-center shrink-0">
                <X className="w-3.5 h-3.5 text-slate-400 stroke-[2]" />
              </div>
              <span className="line-through text-slate-400">{exc}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <button
          onClick={handleCta}
          className={`w-full py-4 rounded-full font-heading font-semibold text-base transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
            highlighted
              ? 'bg-[#E94560] text-white hover:bg-[#D83A54] shadow-lg shadow-[#E94560]/20'
              : 'bg-white text-slate-900 hover:bg-slate-100 shadow-md'
          }`}
        >
          {ctaText}
        </button>
      </div>
    </div>
  );
};
