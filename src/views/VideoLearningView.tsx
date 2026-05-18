import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Maximize2, Settings, MessageSquare, 
  ChevronRight, Play, SkipForward, SkipBack, 
  Volume2, PenLine, Bookmark, Sparkles, X, ChevronLeft
} from 'lucide-react';
import { Button } from '../components/UI';
import { View } from '../types';

export default function VideoLearningView({ setView }: { setView: (v: View) => void }) {
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${isFocusMode ? 'bg-black' : 'bg-background-primary'}`}>
      {/* Header */}
      <AnimatePresence>
        {!isFocusMode && (
          <motion.header 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="flex items-center justify-between px-10 py-8 border-b border-white/[0.06] backdrop-blur-3xl"
          >
            <div className="flex items-center gap-6">
              <button onClick={() => setView('dashboard')} className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:bg-white/[0.08] transition-colors group">
                <ChevronLeft className="w-5 h-5 text-text-secondary group-hover:text-text-primary transition-colors" />
              </button>
              <div>
                <span className="text-[10px] font-bold text-accent uppercase tracking-[0.25em] mb-1.5 block">Module 04 • Evolution</span>
                <h1 className="text-xl font-light tracking-tight text-text-primary">Lesson 12: <span className="font-medium italic">Context vs Redesigned Composition</span></h1>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-2 mr-4">
                {[1, 2, 3].map(i => (
                   <div key={i} className="w-8 h-8 rounded-full border-2 border-background-primary bg-background-elevated overflow-hidden">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=StudyGroup${i}`} alt="Peer" />
                   </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-background-primary bg-accent/20 flex items-center justify-center text-[10px] font-bold text-accent">
                  +12
                </div>
              </div>
              <Button variant="secondary" className="px-6 py-2.5 bg-white/[0.03] backdrop-blur-md" onClick={() => setIsFocusMode(true)}>
                <Sparkles className="w-3.5 h-3.5 mr-2" /> Enter Sanctuary
              </Button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      <main className={`flex gap-0 h-[calc(100vh-100px)] ${isFocusMode ? 'h-screen' : ''}`}>
        {/* Video Player Section */}
        <div className={`relative bg-black flex-1 flex flex-col justify-center overflow-hidden transition-all duration-1000 ${isFocusMode ? 'p-0' : 'p-12'}`}>
          <div className="w-full h-full relative group overflow-hidden rounded-[32px] shadow-2xl">
             {/* Virtual Video Canvas */}
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 duration-500" />
             <img 
               src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=2000" 
               className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-10000 linear"
               alt="Video Content"
             />

             {/* Focus Mode Exit overlay */}
             {isFocusMode && (
               <motion.button 
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                onClick={() => setIsFocusMode(false)}
                className="absolute top-12 left-12 z-50 p-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white/50 hover:text-white"
               >
                 <X className="w-6 h-6" />
               </motion.button>
             )}

             {/* Video Controls Overlay */}
             <div className="absolute inset-x-0 bottom-0 p-12 z-20 opacity-0 group-hover:opacity-100 transition-all transform translate-y-8 group-hover:translate-y-0 duration-700">
                <div className="space-y-8">
                  {/* Timeline */}
                  <div className="relative h-1.5 w-full bg-white/10 rounded-full cursor-pointer group/timeline">
                    <div className="absolute top-0 left-0 h-full w-[45%] bg-accent transition-all group-hover/timeline:h-full shadow-[0_0_15px_rgba(184,227,255,0.6)]" />
                    <div className="absolute top-1/2 left-[45%] -translate-y-1/2 w-4 h-4 bg-white rounded-full opacity-0 group-hover/timeline:opacity-100 transition-opacity shadow-xl" />
                  </div>
                  
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-10">
                       <SkipBack className="w-6 h-6 opacity-60 hover:opacity-100 cursor-pointer transition-all active:scale-90" />
                       <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center cursor-pointer hover:scale-110 active:scale-90 transition-all">
                          <Play className="w-7 h-7 fill-current ml-1" />
                       </div>
                       <SkipForward className="w-6 h-6 opacity-60 hover:opacity-100 cursor-pointer transition-all active:scale-90" />
                       <div className="flex items-center gap-4">
                         <Volume2 className="w-6 h-6" />
                         <span className="text-sm font-light font-mono tracking-widest">14:24 / 32:00</span>
                       </div>
                    </div>
                    <div className="flex items-center gap-10">
                       <div className="flex items-center gap-3 px-5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-light cursor-pointer hover:bg-white/10 transition-all uppercase tracking-widest text-[10px]">
                          Speed: 1.25x
                       </div>
                       <Settings className="w-6 h-6 opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
                       <Maximize2 className="w-6 h-6 opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
                    </div>
                  </div>
                </div>
             </div>

             {/* AI Insight Popup (Contextual) */}
             <AnimatePresence>
               {!isFocusMode && (
                 <motion.div 
                   initial={{ x: 40, opacity: 0 }}
                   animate={{ x: 0, opacity: 1 }}
                   className="absolute right-12 top-12 w-80 p-8 glass-panel rounded-[32px] z-30 bg-background-primary/40"
                  >
                    <div className="flex items-center gap-2 text-[10px] font-bold text-accent uppercase tracking-[0.25em] mb-4">
                       <Sparkles className="w-3.5 h-3.5" /> AI Insight
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed mb-8 font-light">
                      "Mark mentions 'Prop Drilling' here. This directly relates to your last project where we identified component coupling issues."
                    </p>
                    <Button variant="primary" className="w-full py-4 text-[10px] font-bold uppercase tracking-widest">Connect Knowledge</Button>
                 </motion.div>
               )}
             </AnimatePresence>
          </div>
        </div>

        {/* Sidebar Resources / Notes */}
        {!isFocusMode && (
          <aside className="w-[400px] border-l border-white/[0.06] bg-background-secondary/10 flex flex-col">
            <div className="flex border-b border-white/[0.06] overflow-hidden bg-background-secondary/40">
               <button 
                onClick={() => setShowNotes(false)}
                className={`flex-1 py-6 text-[10px] font-bold uppercase tracking-[0.25em] transition-all border-b-2 ${!showNotes ? 'border-accent text-accent' : 'border-transparent text-text-secondary'}`}
               >
                 Evolution Outline
               </button>
               <button 
                onClick={() => setShowNotes(true)}
                className={`flex-1 py-6 text-[10px] font-bold uppercase tracking-[0.25em] transition-all border-b-2 ${showNotes ? 'border-accent text-accent' : 'border-transparent text-text-secondary'}`}
               >
                 Personal Ledger
               </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-8">
               <AnimatePresence mode="wait">
                 {!showNotes ? (
                   <motion.div 
                    key="outline"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-10"
                   >
                     {[
                       { id: 1, time: "00:00", title: "Introduction to Composition", duration: "2:45", status: "completed" },
                       { id: 2, time: "02:45", title: "The Problem with Prop Drilling", duration: "8:10", status: "active" },
                       { id: 3, time: "10:55", title: "Designing Flexible API Components", duration: "12:30", status: "upcoming" },
                       { id: 4, time: "23:25", title: "Performance Benchmarking", duration: "5:20", status: "upcoming" },
                       { id: 5, time: "28:45", title: "Summary & Lab Assignment", duration: "3:15", status: "upcoming" }
                     ].map((item) => (
                       <div key={item.id} className={`group cursor-pointer flex gap-5 ${item.status === 'active' ? 'text-accent' : 'text-text-secondary hover:text-text-primary'}`}>
                          <span className="text-[10px] font-mono mt-1.5 w-10 shrink-0 opacity-40">{item.time}</span>
                          <div className="flex-1">
                             <p className={`text-lg font-light tracking-tight leading-tight mb-2 ${item.status === 'active' ? 'text-text-primary' : ''}`}>{item.title}</p>
                             <div className="flex items-center justify-between">
                               <span className="text-[11px] font-light italic tracking-wide opacity-50">{item.duration}m duration</span>
                               {item.status === 'completed' && <div className="w-1.5 h-1.5 rounded-full bg-success shadow-[0_0_8px_rgba(174,230,184,0.6)]" />}
                             </div>
                          </div>
                       </div>
                     ))}
                   </motion.div>
                 ) : (
                   <motion.div 
                    key="notes"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                   >
                      <div className="p-6 rounded-[24px] bg-white/[0.03] border border-accent/20">
                         <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] font-mono text-accent uppercase tracking-widest">TIMESTAMP: 12:44</span>
                            <Bookmark className="w-4 h-4 text-accent" />
                         </div>
                         <p className="text-sm font-light leading-relaxed text-text-primary">Composition vs Context: Always prefer composition when children don't need to know about the parent's data structure.</p>
                      </div>
                      <div className="p-6 rounded-[24px] bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] transition-all cursor-text min-h-[200px]">
                         <p className="text-sm text-text-secondary italic font-light">Enter focus mode to jot down more deep insights...</p>
                      </div>
                      <div className="flex gap-4 pt-4">
                        <Button variant="secondary" className="flex-1 py-4 text-[10px] font-bold uppercase tracking-widest">
                          <PenLine className="w-4 h-4 mr-2" /> Scribble
                        </Button>
                        <Button variant="secondary" className="flex-1 py-4 text-[10px] font-bold uppercase tracking-widest">
                          Export Ledger
                        </Button>
                      </div>
                   </motion.div>
                 )}
               </AnimatePresence>
            </div>

            <div className="p-10 border-t border-white/[0.06] bg-background-secondary/20">
               <Button onClick={() => setView('workspace')} className="w-full py-5 text-[11px] font-bold uppercase tracking-[0.2em] shadow-[0_20px_50px_rgba(184,227,255,0.1)]">
                 Initialize Lab Workspace
               </Button>
            </div>
          </aside>
        )}
      </main>
    </div>
  );
}
