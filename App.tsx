
import React, { useState, useEffect, useCallback } from 'react';
import { AppMode, DailyInsight, Tip } from './types';
import { Layout } from './components/Layout';
import { DailyCard } from './components/DailyCard';
import { ChatBot } from './components/ChatBot';
import { generateDailyInsight, generateCategoryTips } from './services/geminiService';

const LOVE_CATEGORIES = ['Comunicación', 'Ideas de Citas', 'Resolución de Conflictos', 'Lenguajes del Amor'];
const STUDY_CATEGORIES = ['Gestión del Tiempo', 'Hacks de Memoria', 'Técnicas de Enfoque', 'Estrategia de Exámenes'];

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('love');
  const [dailyInsight, setDailyInsight] = useState<DailyInsight | null>(null);
  const [tips, setTips] = useState<Tip[]>([]);
  const [loadingDaily, setLoadingDaily] = useState(true);
  const [loadingTips, setLoadingTips] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const fetchDaily = useCallback(async (currentMode: AppMode) => {
    setLoadingDaily(true);
    try {
      const insight = await generateDailyInsight(currentMode);
      setDailyInsight(insight);
    } catch (error) {
      console.error("Error al obtener la reflexión diaria", error);
    } finally {
      setLoadingDaily(false);
    }
  }, []);

  const fetchCategoryTips = useCallback(async (currentMode: AppMode, category: string) => {
    setLoadingTips(true);
    try {
      const newTips = await generateCategoryTips(currentMode, category);
      setTips(newTips);
    } catch (error) {
      console.error("Error al obtener consejos de categoría", error);
    } finally {
      setLoadingTips(false);
    }
  }, []);

  useEffect(() => {
    fetchDaily(mode);
    const initialCategory = mode === 'love' ? LOVE_CATEGORIES[0] : STUDY_CATEGORIES[0];
    setSelectedCategory(initialCategory);
    fetchCategoryTips(mode, initialCategory);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    fetchCategoryTips(mode, cat);
  };

  const categories = mode === 'love' ? LOVE_CATEGORIES : STUDY_CATEGORIES;

  return (
    <Layout mode={mode} setMode={setMode}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Columna Izquierda: Reflexión y Categorías */}
        <div className="lg:col-span-2 space-y-8">
          <DailyCard insight={dailyInsight} mode={mode} loading={loadingDaily} />
          
          <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
              <h3 className="text-xl font-bold text-slate-800">Explorar Consejos</h3>
              <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                      selectedCategory === cat
                        ? (mode === 'love' ? 'bg-rose-500 text-white shadow-lg' : 'bg-indigo-500 text-white shadow-lg')
                        : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {loadingTips ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="animate-pulse h-32 bg-slate-100 rounded-2xl" />
                ))
              ) : (
                tips.map((tip) => (
                  <div
                    key={tip.id}
                    className="group p-6 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-slate-200 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{tip.icon}</span>
                      <h4 className="font-bold text-slate-800">{tip.title}</h4>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{tip.content}</p>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Columna Derecha: Características Mini */}
        <div className="space-y-8">
          <section className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm overflow-hidden relative">
             <div className={`absolute top-0 right-0 p-4 opacity-10 text-6xl ${mode === 'love' ? 'text-rose-500' : 'text-indigo-500'}`}>
               {mode === 'love' ? '💑' : '🎓'}
             </div>
             <h3 className="text-lg font-bold text-slate-800 mb-4">Desafíos Rápidos</h3>
             <ul className="space-y-4">
               {[
                 { title: mode === 'love' ? 'Contacto Visual' : 'Pomodoro', desc: mode === 'love' ? 'Mira a los ojos de tu pareja durante 60 segundos.' : 'Estudia durante 25 minutos sin abrir pestañas nuevas.' },
                 { title: mode === 'love' ? 'Gratitud' : 'Recuerdo Activo', desc: mode === 'love' ? 'Dile una cosa que aprecies de ellos hoy.' : 'Cierra tu libro y escribe 5 puntos principales de memoria.' }
               ].map((c, i) => (
                 <li key={i} className="flex gap-4 items-start group">
                   <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${mode === 'love' ? 'bg-rose-100 text-rose-600' : 'bg-indigo-100 text-indigo-600'}`}>
                     {i + 1}
                   </div>
                   <div>
                     <h5 className="text-sm font-bold text-slate-700">{c.title}</h5>
                     <p className="text-xs text-slate-500 leading-relaxed">{c.desc}</p>
                   </div>
                 </li>
               ))}
             </ul>
             <button className={`w-full mt-6 py-3 rounded-xl text-sm font-bold transition-all ${mode === 'love' ? 'bg-rose-50 text-rose-600 hover:bg-rose-100' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}>
               Nuevo Desafío
             </button>
          </section>

          <section className={`p-6 rounded-3xl border-2 border-dashed ${mode === 'love' ? 'border-rose-200 bg-rose-50/30' : 'border-indigo-200 bg-indigo-50/30'}`}>
            <h3 className="text-lg font-bold text-slate-800 mb-2">¿Sabías que...?</h3>
            <p className="text-sm text-slate-600 italic">
              {mode === 'love' 
                ? "El contacto físico, como tomarse de las manos, puede sincronizar los ritmos cardíacos de la pareja."
                : "El 'Efecto de Espaciado' demuestra que la memoria se preserva mejor cuando las sesiones de estudio están distribuidas en el tiempo."}
            </p>
          </section>

          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] group shadow-lg">
             <img src={`https://picsum.photos/seed/${mode === 'love' ? 'romantic' : 'knowledge'}/800/600`} alt="Estilo de Vida" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
               <p className="text-white text-sm font-medium">El equilibrio no es algo que encuentras, es algo que creas.</p>
             </div>
          </div>
        </div>
      </div>

      <ChatBot mode={mode} />
    </Layout>
  );
};

export default App;
