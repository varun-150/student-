import { useState } from 'react';
import { motion } from 'motion/react';
import { Code, Eye, Save, Sparkles, ChevronLeft, Terminal } from 'lucide-react';
import { Button, Logo } from '../components/UI';
import { View } from '../types';

export default function WorkspaceView({ setView }: { setView: (v: View) => void }) {
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');

  return (
    <div className="h-screen flex flex-col bg-[#050B11] overflow-hidden text-text-primary">
       {/* Header */}
       <header className="px-10 py-6 border-b border-white/[0.04] flex items-center justify-between backdrop-blur-3xl bg-[#07111A]/60">
          <div className="flex items-center gap-8">
             <button onClick={() => setView('video-learning')} className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:bg-white/[0.08] transition-colors group">
                <ChevronLeft className="w-5 h-5 text-text-secondary group-hover:text-text-primary transition-colors" />
             </button>
             <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <Code className="w-4 h-4 text-accent opacity-60" />
                <span className="text-[11px] font-mono tracking-wider opacity-60">evolution_fragment_04.tsx</span>
             </div>
          </div>

          <div className="flex items-center bg-white/[0.03] p-1.5 rounded-2xl border border-white/[0.06] backdrop-blur-xl">
             <button 
              onClick={() => setActiveTab('editor')}
              className={`px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${activeTab === 'editor' ? 'bg-[#F5F7FA] text-[#07111A] shadow-xl' : 'text-text-secondary hover:text-text-primary'}`}
             >
                Editor
             </button>
             <button 
              onClick={() => setActiveTab('preview')}
              className={`px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${activeTab === 'preview' ? 'bg-[#F5F7FA] text-[#07111A] shadow-xl' : 'text-text-secondary hover:text-text-primary'}`}
             >
                Preview
             </button>
          </div>

          <div className="flex items-center gap-4">
             <button className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:bg-white/[0.08] transition-colors">
                <Save className="w-4 h-4 text-text-secondary" />
             </button>
             <Button className="px-8 py-2.5 text-[10px] font-bold uppercase tracking-widest shadow-[0_20px_40px_rgba(184,227,255,0.1)]">Submit Fragment</Button>
          </div>
       </header>

       <main className="flex-1 flex overflow-hidden">
          {/* Editor Area */}
          <div className={`flex-1 flex flex-col h-full bg-[#050B11] ${activeTab === 'preview' ? 'hidden md:flex' : 'flex'}`}>
             <div className="flex-1 font-mono text-[13px] p-12 overflow-y-auto no-scrollbar relative leading-relaxed">
                <div className="flex gap-10">
                   <div className="text-text-secondary/10 select-none text-right font-light">
                      {Array.from({ length: 40 }).map((_, i) => (
                        <div key={i} className="mb-1">{i + 1}</div>
                      ))}
                   </div>
                   <div className="flex-1 text-text-primary/70 space-y-1">
                      <p><span className="text-accent italic opacity-90">import</span> {"{ motion }"} <span className="text-accent italic opacity-90">from</span> <span className="text-accent-secondary opacity-90">'motion/react'</span>;</p>
                      <p>&nbsp;</p>
                      <p><span className="text-accent italic opacity-90">export default function</span> <span className="text-text-primary font-medium">EvolutionFragment</span>() {"{"}</p>
                      <p>&nbsp;&nbsp;<span className="text-accent italic opacity-90">const</span> [active, setActive] = <span className="text-accent-secondary">useState</span>(<span className="text-accent">false</span>);</p>
                      <p>&nbsp;</p>
                      <p>&nbsp;&nbsp;<span className="text-accent italic opacity-90">return</span> (</p>
                      <p>&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-accent">motion.div</span></p>
                      <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-accent italic opacity-90">whileHover</span>={"{{ scale: 1.05 }}"}</p>
                      <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-accent italic opacity-90">className</span>=<span className="text-accent-secondary">"premium-card p-12"</span></p>
                      <p>&nbsp;&nbsp;&nbsp;&nbsp;&gt;</p>
                      <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-text-secondary/30 italic">// Encode spatial logic here</span></p>
                      <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-accent">h1</span>&gt;The Neural Interface&lt;/<span className="text-accent">h1</span>&gt;</p>
                      <p>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-accent">motion.div</span>&gt;</p>
                      <p>&nbsp;&nbsp;);</p>
                      <p>{"}"}</p>
                      <motion.div 
                        animate={{ opacity: [1, 0] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="w-[2px] h-[20px] bg-accent ml-2 inline-block align-middle shadow-[0_0_8px_rgba(184,227,255,1)]" 
                      />
                   </div>
                </div>

                {/* AI Suggestions Floating Panel */}
                <div className="absolute bottom-12 right-12 w-96 p-8 rounded-[32px] backdrop-blur-3xl bg-accent/5 border border-accent/20 shadow-2xl">
                   <div className="flex items-center gap-3 text-[10px] font-bold text-accent uppercase tracking-[0.25em] mb-4">
                      <Sparkles className="w-4 h-4" /> Cognitive Assistant
                   </div>
                   <p className="text-sm text-text-secondary leading-relaxed mb-8 font-light">
                     "You're implementing a scaling transition. Should I calculate the <span className="text-accent">spring damping</span> values for a high-end cinematic feel?"
                   </p>
                   <div className="flex gap-4">
                     <Button className="flex-1 py-3 text-[10px] font-bold uppercase tracking-widest shadow-lg">Apply Physics</Button>
                     <Button variant="secondary" className="flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border-white/[0.06]">Ignore</Button>
                   </div>
                </div>
             </div>
             
             {/* Bottom Terminal Bar */}
             <div className="h-12 bg-[#07111A]/80 border-t border-white/[0.04] px-10 flex items-center justify-between">
                <div className="flex items-center gap-6 opacity-40">
                   <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest">
                      <Terminal className="w-3 h-3" /> Console: Ready
                   </div>
                   <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest">
                      Node v20.x • React 18
                   </div>
                </div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-success opacity-80 flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" /> Compilation Successful
                </div>
             </div>
          </div>

          {/* Preview / Instruction Area */}
          <div className={`w-[500px] border-l border-white/[0.04] bg-[#07111A]/40 backdrop-blur-md flex flex-col h-full ${activeTab === 'editor' ? 'hidden md:flex' : 'flex'}`}>
             <div className="p-12 border-b border-white/[0.04]">
                <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.3em] mb-8">Lab Objective • Evolution 04</h3>
                <p className="text-lg font-light leading-relaxed mb-10 text-text-primary">Master the <span className="font-medium italic">biological resonance</span> of movement. Orchestrate a fragment that responds to user intent with weighted mass.</p>
                <div className="space-y-4">
                   <div className="flex items-center gap-4 p-4 rounded-2xl bg-success/5 border border-success/20 text-success text-[10px] font-bold uppercase tracking-widest leading-none">
                      <div className="w-2 h-2 rounded-full bg-success shadow-[0_0_8px_rgba(174,230,184,1)]" /> Syntax Harmonized
                   </div>
                   <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-text-secondary/40 text-[10px] font-bold uppercase tracking-widest leading-none">
                      <div className="w-2 h-2 rounded-full bg-white/10" /> Pending: Dynamic Mass
                   </div>
                </div>
             </div>

             <div className="flex-1 p-12 bg-black/40 flex items-center justify-center relative">
                <div className="absolute top-8 left-10 text-[9px] font-bold text-text-secondary/20 uppercase tracking-[0.3em]">Neural Feed • Live</div>
                <motion.div 
                  whileHover={{ scale: 1.05, boxShadow: "0 0 60px rgba(184,220,255,0.05)" }}
                  className="premium-card w-64 h-80 flex flex-col items-center justify-center text-center p-10 cursor-pointer group"
                >
                   <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-8 shadow-inner group-hover:scale-110 transition-transform">
                      <Eye className="w-8 h-8" />
                   </div>
                   <h4 className="text-xl font-light tracking-tight mb-2">Neural Card</h4>
                   <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary opacity-40">Prototype Active</p>
                </motion.div>
             </div>
          </div>
       </main>
    </div>
  );
}
