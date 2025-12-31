
import React from 'react';
import { DailyInsight, AppMode } from '../types';

interface DailyCardProps {
  insight: DailyInsight | null;
  mode: AppMode;
  loading: boolean;
}

export const DailyCard: React.FC<DailyCardProps> = ({ insight, mode, loading }) => {
  const isLove = mode === 'love';

  if (loading) {
    return (
      <div className="animate-pulse bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
        <div className="h-4 bg-slate-200 rounded w-3/4 mb-4"></div>
        <div className="h-8 bg-slate-200 rounded w-full mb-6"></div>
        <div className="h-4 bg-slate-200 rounded w-1/2"></div>
      </div>
    );
  }

  if (!insight) return null;

  return (
    <div className={`relative overflow-hidden bg-white rounded-3xl p-8 border border-slate-200 shadow-xl transition-all duration-300 hover:shadow-2xl`}>
      <div className={`absolute top-0 right-0 w-32 h-32 opacity-10 blur-2xl -mr-10 -mt-10 rounded-full ${isLove ? 'bg-rose-500' : 'bg-indigo-500'}`} />
      
      <div className="relative z-10">
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-6 ${isLove ? 'bg-rose-100 text-rose-600' : 'bg-indigo-100 text-indigo-600'}`}>
          Reflexión del Día
        </span>
        
        <blockquote className="mb-6">
          <p className="text-2xl font-serif italic text-slate-800 leading-relaxed mb-4">
            "{insight.quote}"
          </p>
          <footer className="text-slate-500 font-medium">— {insight.author}</footer>
        </blockquote>

        <div className={`p-6 rounded-2xl ${isLove ? 'bg-rose-50' : 'bg-indigo-50'} border border-dashed ${isLove ? 'border-rose-200' : 'border-indigo-200'}`}>
          <h4 className={`text-sm font-bold uppercase tracking-wide mb-2 ${isLove ? 'text-rose-700' : 'text-indigo-700'}`}>
            Consejo de Hoy
          </h4>
          <p className="text-slate-700 leading-relaxed">{insight.mainTip}</p>
        </div>
      </div>
    </div>
  );
};
