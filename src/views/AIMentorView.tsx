import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, Bot, User, Maximize2, MoreHorizontal, Zap, ChevronLeft } from 'lucide-react';
import { Button, Logo, Card } from '../components/UI';
import { View } from '../types';

export default function AIMentorView({ setView }: { setView: (v: View) => void }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello Alex. I've been reviewing your progress on the 'Advanced State Patterns' module. You seem to be exploring the boundaries of Reducers.\n\nWould you like a first-principles architectural explanation, or should we deconstruct a practical implementation together?" },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', content: "Thoughtful question. Let's look at the Reducer as a 'Pure State Transition Machine'. Imagine a vault that only rotates its lock under specific, immutable conditions. That guarantees predictability in high-concurrency interfaces." }]);
    }, 1200);
  };

  return (
    <div className="flex h-screen bg-background-primary overflow-hidden">
       {/* Left Rail */}
       <aside className="w-80 border-r border-white/[0.06] bg-background-secondary/20 flex flex-col">
          <div className="p-10 border-b border-white/[0.06] flex items-center justify-between">
             <button onClick={() => setView('dashboard')} className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:bg-white/[0.08] transition-colors group">
                <ChevronLeft className="w-5 h-5 text-text-secondary group-hover:text-text-primary transition-colors" />
             </button>
             <Logo className="scale-75" />
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar p-8 space-y-6">
             <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.25em] mb-8">Evolution Logs</h3>
             <div className="premium-card p-6 border-accent/20 bg-accent/5 cursor-pointer">
                <p className="text-sm font-medium text-text-primary mb-2">State Machine Logic</p>
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                   <span className="text-[10px] text-accent uppercase font-bold tracking-widest">Active Attunement</span>
                </div>
             </div>
             <div className="premium-card p-6 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all cursor-pointer">
                <p className="text-sm font-medium text-text-primary mb-2">Visual Hierarchy Theory</p>
                <p className="text-[10px] text-text-secondary uppercase font-bold tracking-widest">Synchronized 2d ago</p>
             </div>
          </div>

          <div className="p-8 border-t border-white/[0.06]">
             <div className="p-6 rounded-[28px] bg-accent/5 border border-accent/10">
                <div className="flex items-center gap-2 mb-4 text-accent">
                   <Zap className="w-4 h-4" />
                   <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Flow Peak Zone</span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed font-light">Your retention capacity is currently 22% above baseline. Optimal for high-complexity abstract reasoning.</p>
             </div>
          </div>
       </aside>

       {/* Chat Area */}
       <main className="flex-1 flex flex-col bg-background-primary relative">
          <header className="px-12 py-8 border-b border-white/[0.06] flex items-center justify-between backdrop-blur-3xl">
             <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent shadow-[0_0_20px_rgba(184,227,255,0.1)]">
                   <Bot className="w-7 h-7" />
                </div>
                <div>
                   <h2 className="text-lg font-light tracking-tight">Æther <span className="font-medium italic">Curator</span></h2>
                   <div className="flex items-center gap-2 mt-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-success shadow-[0_0_8px_rgba(174,230,184,0.4)]" />
                      <span className="text-[10px] text-text-secondary font-bold uppercase tracking-widest opacity-60">Neural Synchronization Active</span>
                   </div>
                </div>
             </div>
             <div className="flex items-center gap-4">
                <button className="p-3 rounded-full hover:bg-white/[0.05] transition-colors"><Maximize2 className="w-5 h-5 text-text-secondary" /></button>
                <button className="p-3 rounded-full hover:bg-white/[0.05] transition-colors"><MoreHorizontal className="w-5 h-5 text-text-secondary" /></button>
             </div>
          </header>

          <div className="flex-1 overflow-y-auto no-scrollbar px-12 py-16 space-y-12">
             {messages.map((m, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex gap-8 max-w-4xl ${m.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                >
                   <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-1 ${m.role === 'assistant' ? 'bg-accent/10 text-accent' : 'bg-white/5 text-text-secondary border border-white/[0.06]'}`}>
                      {m.role === 'assistant' ? <Sparkles className="w-5 h-5" /> : <User className="w-5 h-5" />}
                   </div>
                   <div className={`flex-1 p-8 rounded-[32px] border ${m.role === 'assistant' ? 'bg-white/[0.02] border-white/[0.06] text-text-primary' : 'bg-[#F5F7FA] text-[#07111A] border-transparent shadow-2xl'}`}>
                      <p className="text-base font-light leading-relaxed whitespace-pre-wrap">{m.content}</p>
                   </div>
                </motion.div>
             ))}
          </div>

          <div className="px-12 pb-12">
             <div className="max-w-5xl mx-auto relative group">
                <div className="relative premium-card p-3 flex items-center gap-4 group-focus-within:border-accent/30 group-focus-within:shadow-[0_0_50px_rgba(184,227,255,0.08)] transition-all bg-background-secondary/40 backdrop-blur-3xl">
                   <textarea 
                     value={input}
                     onChange={(e) => setInput(e.target.value)}
                     onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())}
                     placeholder="Inquire with the Æther Core..."
                     className="flex-1 bg-transparent border-none outline-none resize-none py-4 px-6 text-base text-text-primary placeholder:text-text-secondary/30 h-16 font-light no-scrollbar"
                   />
                   <Button 
                    className="h-16 w-16 rounded-2xl flex items-center justify-center p-0 shrink-0 shadow-lg"
                    onClick={sendMessage}
                   >
                      <Send className="w-6 h-6" />
                   </Button>
                </div>
                <div className="mt-4 flex items-center justify-center gap-8 opacity-20">
                   <span className="text-[9px] font-bold uppercase tracking-[0.3em]">Shift + Enter for logic break</span>
                   <span className="text-[9px] font-bold uppercase tracking-[0.3em]">Attuned to Alex.L4</span>
                </div>
             </div>
          </div>
       </main>
    </div>
  );
}
