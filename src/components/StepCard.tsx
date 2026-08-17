import React from 'react';

interface StepCardProps {
  stepNumber: number;
  icon: string;
  title: string;
  description: string;
  isLast?: boolean;
}

export const StepCard: React.FC<StepCardProps> = ({
  stepNumber,
  icon,
  title,
  description,
  isLast = false,
}) => {
  return (
    <div className="relative flex flex-col h-full">
      {/* Connector Line for Desktop */}
      {!isLast && (
        <div className="hidden lg:block absolute top-10 left-full w-full h-[1px] bg-slate-800 -translate-x-6 z-0" />
      )}

      <div className="relative z-10 bg-slate-900/60 backdrop-blur-xl p-8 rounded-3xl flex flex-col justify-between h-full border border-slate-800/80 hover:border-slate-700 transition-all duration-300 hover:-translate-y-1 group">
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-xl shadow-inner group-hover:scale-105 transition-transform duration-300">
              {icon}
            </div>
            <span className="font-heading font-semibold text-lg text-slate-500 group-hover:text-slate-300 transition-colors">
              0{stepNumber}
            </span>
          </div>

          <h3 className="font-heading font-semibold text-lg text-white mb-2.5 tracking-tight">
            {title}
          </h3>
          <p className="text-sm text-slate-400 font-sans leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};
