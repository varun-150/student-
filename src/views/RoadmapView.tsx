import { motion } from 'motion/react';
import { Target, ChevronLeft, Zap, Brain, Sparkles, Lock, Clock } from 'lucide-react';
import { Button } from '../components/UI';
import { View } from '../types';

export default function RoadmapView({ setView }: { setView: (v: View) => void }) {
  const steps = [
    { id: 1, title: "Foundations of Visual Hierarchy", description: "Master the biological triggers of attention and eye flow in digital architecture.", status: "completed" },
    { id: 2, title: "Emotional Interaction Physics", description: "Design interfaces that feel natural, predictable, and deeply satisfying to the human touch.", status: "completed" },
    { id: 3, title: "Immersive Layout Systems", description: "Building spatial environments that respect cognitive limits and focus cycles.", status: "current" },
    { id: 4, title: "Cognitive Resonance Theory", description: "The psychology of user retention and the science of mental model synchronization.", status: "upcoming" },
    { id: 5, title: "Final Mastery Project", description: "Synthesizing your knowledge into a cinematic product experience.", status: "locked" },
  ];

  return (
    <div className="min-h-screen bg-background-primary overflow-x-hidden flex flex-col">
      {/* Sidebar navigation is assumed from global layout, but we need a sub-header here if any */}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar p-12 relative z-10">
        <header className="flex justify-between items-end mb-24 max-w-6xl mx-auto">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <button onClick={() => setView('dashboard')} className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:bg-white/[0.08] transition-colors group">
                <ChevronLeft className="w-5 h-5 text-text-secondary group-hover:text-text-primary transition-colors" />
              </button>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary">Mastery Roadmap</span>
            </div>
            <h1 className="text-[42px] font-light tracking-tight text-text-primary">
              The Path of <span className="font-medium italic">Pure Design.</span>
            </h1>
          </div>
          <div className="text-right">
            <span className="text-4xl font-light text-accent">14%</span>
            <p className="text-[10px] font-bold uppercase tracking-widest text-text-secondary mt-1">Global Mastery</p>
          </div>
        </header>

        <div className="max-w-4xl mx-auto py-20 relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/[0.06] -translate-x-1/2" />
          
          <div className="space-y-32">
            {steps.map((step, i) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`relative flex items-center gap-16 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Step Connector Node */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-background-primary border-2 border-white/[0.1] z-20 flex items-center justify-center">
                  <div className={`w-1.5 h-1.5 rounded-full ${step.status === 'completed' ? 'bg-success' : step.status === 'current' ? 'bg-accent animate-pulse' : 'bg-white/10'}`} />
                </div>

                {/* Content Card */}
                <div className="w-1/2">
                   <div className={`premium-card p-8 group transition-all duration-700 ${step.status === 'current' ? 'border-accent/30 shadow-[0_20px_50px_rgba(184,227,255,0.1)] scale-105' : 'opacity-40 grayscale hover:opacity-100 hover:grayscale-0'}`}>
                      <div className="flex justify-between items-start mb-6">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Phase 0{i + 1}</span>
                        {step.status === 'locked' && <Lock className="w-4 h-4 text-text-secondary/50" />}
                      </div>
                      <h3 className="text-2xl font-light tracking-tight mb-4 group-hover:text-text-primary transition-colors">{step.title}</h3>
                      <p className="text-sm text-text-secondary font-light leading-relaxed mb-8">{step.description}</p>
                      
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-2">
                           <Clock className="w-3.5 h-3.5 text-text-secondary" />
                           <span className="text-xs text-text-secondary font-light">4h 20m</span>
                         </div>
                         {step.status === 'current' && (
                           <Button variant="primary" className="py-2 text-[10px] h-auto" onClick={() => setView('video-learning')}>
                              Resume Evolution
                           </Button>
                         )}
                      </div>
                   </div>
                </div>

                {/* Aesthetic Filler Area */}
                <div className="w-1/2 flex justify-center">
                  <div className={`text-[80px] font-medium opacity-5 select-none ${step.status === 'current' ? 'opacity-10 text-accent' : ''}`}>0{i + 1}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Insight Footer */}
        <div className="mt-40 max-w-2xl mx-auto premium-card p-10 bg-accent/5 border-accent/10">
          <div className="flex items-start gap-6">
             <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-accent" />
             </div>
             <div>
                <h4 className="text-lg font-medium mb-2">Architectural Focus Advised</h4>
                <p className="text-sm text-text-secondary font-light leading-relaxed mb-6">
                  Based on your performance in Phase 04, I've adjusted your Phase 05 to emphasize "Composition Over Inheritance". This matches your analytical peaks.
                </p>
                <div className="flex gap-4">
                  <Button variant="secondary" className="py-2 text-[10px] h-auto">Accept Adaptation</Button>
                  <Button variant="ghost" className="py-2 text-[10px] h-auto">View Reasoning</Button>
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
