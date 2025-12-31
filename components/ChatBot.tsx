
import React, { useState, useRef, useEffect } from 'react';
import { AppMode, ChatMessage } from '../types';
import { askLovia } from '../services/geminiService';

interface ChatBotProps {
  mode: AppMode;
}

export const ChatBot: React.FC<ChatBotProps> = ({ mode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const isLove = mode === 'love';

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await askLovia(mode, userMsg, messages);
      setMessages(prev => [...prev, { role: 'assistant', content: response || 'Lo siento, tengo problemas para conectarme.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: '¡Ups! Algo salió mal.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-[350px] sm:w-[400px] flex flex-col max-h-[500px] animate-in slide-in-from-bottom-4 duration-300">
          <div className={`p-4 rounded-t-2xl flex items-center justify-between text-white ${isLove ? 'bg-rose-500' : 'bg-indigo-500'}`}>
            <div className="flex items-center gap-2">
              <span className="text-xl">{isLove ? '💖' : '🧠'}</span>
              <div>
                <h3 className="font-bold text-sm">Pregunta a Lovia</h3>
                <p className="text-[10px] opacity-80">En línea y lista para ayudar</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[300px] bg-slate-50">
            {messages.length === 0 && (
              <p className="text-center text-slate-400 text-sm mt-10">
                ¡Pregúntame lo que quieras sobre {isLove ? 'relaciones' : 'estudios'}!
              </p>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  m.role === 'user' 
                    ? `text-white ${isLove ? 'bg-rose-500' : 'bg-indigo-500'} rounded-tr-none` 
                    : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none animate-pulse">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-slate-100">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe tu pregunta..."
                className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-slate-300 outline-none"
              />
              <button
                type="submit"
                className={`p-2 rounded-xl text-white transition-transform active:scale-95 ${isLove ? 'bg-rose-500' : 'bg-indigo-500'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-2xl transition-all duration-300 hover:scale-110 active:scale-95 text-white ${isLove ? 'bg-rose-500' : 'bg-indigo-500'}`}
        >
          {isLove ? '💬' : '🧠'}
        </button>
      )}
    </div>
  );
};
