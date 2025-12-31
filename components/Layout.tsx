
import React from 'react';
import { AppMode } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  mode: AppMode;
  setMode: (mode: AppMode) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, mode, setMode }) => {
  const isLove = mode === 'love';

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isLove ? 'bg-rose-50' : 'bg-indigo-50'}`}>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className={`text-2xl font-serif font-bold ${isLove ? 'text-rose-600' : 'text-indigo-600'}`}>
              Lovia
            </span>
            <div className="hidden sm:flex h-6 w-[1px] bg-slate-200 mx-4" />
            <p className="hidden sm:block text-sm text-slate-500 font-medium">
              {isLove ? 'El Compañero de tu Corazón' : 'El Arquitecto de tu Mente'}
            </p>
          </div>

          <div className="flex items-center p-1 bg-slate-100 rounded-full border border-slate-200">
            <button
              onClick={() => setMode('love')}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                isLove ? 'bg-rose-500 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <span>❤️</span> Amor
            </button>
            <button
              onClick={() => setMode('study')}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                !isLove ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <span>📖</span> Estudio
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400 text-sm">© 2024 Lovia. Equilibra tu vida, cultiva tu futuro.</p>
        </div>
      </footer>
    </div>
  );
};
