import { motion } from 'motion/react';
import { 
  Trophy, Star, Target, Zap, 
  ArrowLeft, Share2, Award, 
  BookOpen, Clock, ChevronLeft
} from 'lucide-react';
import { Button, Card, Logo } from '../components/UI';
import { View } from '../types';

export default function ProfileView({ setView }: { setView: (v: View) => void }) {
  return (
    <div className="min-h-screen bg-background-primary flex flex-col">
       <header className="px-12 py-10 flex items-center justify-between sticky top-0 bg-background-primary/80 backdrop-blur-3xl z-20 border-b border-white/[0.04]">
         <div className="flex items-center gap-6">
            <button onClick={() => setView('dashboard')} className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:bg-white/[0.08] transition-colors group">
              <ChevronLeft className="w-5 h-5 text-text-secondary group-hover:text-text-primary transition-colors" />
            </button>
            <h1 className="text-xl font-light tracking-tight">Your <span className="font-medium italic">Evolution.</span></h1>
         </div>
         <Button variant="secondary" className="px-6 bg-white/[0.03] border-white/[0.06]">
            <Share2 className="w-4 h-4 mr-2 opacity-60" /> Share Presence
         </Button>
      </header>

      <main className="max-w-7xl mx-auto py-16 px-12 w-full">
         <div className="grid grid-cols-12 gap-16">
            {/* User Info */}
            <div className="col-span-12 lg:col-span-4 space-y-12">
               <div className="text-center lg:text-left">
                  <div className="relative inline-block mb-10">
                     <div className="absolute inset-0 bg-accent blur-[100px] opacity-10 rounded-full" />
                     <div className="relative w-48 h-48 rounded-[64px] border border-white/[0.08] overflow-hidden p-2 bg-white/[0.03]">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Profile" className="w-full h-full object-cover rounded-[52px]" />
                     </div>
                     <div className="absolute -bottom-2 -right-2 w-14 h-14 rounded-2xl bg-[#F5F7FA] text-[#07111A] flex items-center justify-center font-bold text-2xl shadow-2xl">
                        12
                     </div>
                  </div>
                  <h2 className="text-[42px] font-light tracking-tight text-text-primary mb-2">Alex <span className="font-medium">Sterling</span></h2>
                  <p className="text-lg text-text-secondary font-light italic opacity-60 px-4 lg:px-0">Cognitive Explorer • Spatial Architect</p>
               </div>

               <div className="space-y-4">
                  <StatRow label="Focus Hours" value="142h" icon={Clock} active />
                  <StatRow label="Insights Found" value="84" icon={Zap} />
                  <StatRow label="Courses Mastered" value="6" icon={BookOpen} />
                  <StatRow label="Global Rank" value="Top 2%" icon={Star} />
               </div>

               <div className="premium-card p-10 bg-accent/5 border-accent/10">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-6">Active Evolution</h3>
                  <p className="text-2xl font-light tracking-tight mb-6">Mastering Spatial <br/><span className="font-medium italic">Interaction Design</span></p>
                  <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden mb-4">
                     <div className="h-full bg-accent w-[82%] shadow-[0_0_12px_rgba(184,227,255,0.6)]" />
                  </div>
                  <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest opacity-40">82% to Elite Synchrony</p>
               </div>
            </div>

            {/* Achievements & Activity */}
            <div className="col-span-12 lg:col-span-8 space-y-24">
               <section>
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-secondary mb-12 flex items-center gap-3">
                     <Trophy className="w-4 h-4 text-accent" /> Distinguished Merit
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                     {[
                       { title: "Flow Master", desc: "4h Deep Focus", icon: Zap },
                       { title: "Early Architect", desc: "Mastered L1-L3", icon: BookOpen },
                       { title: "Night Owl", desc: "Late night insights", icon: Award },
                       { title: "Social Scholar", desc: "82 peer helps", icon: Trophy }
                     ].map((item, i) => (
                        <motion.div 
                          key={i}
                          whileHover={{ y: -6 }}
                          className="flex flex-col items-center text-center p-8 rounded-[32px] bg-white/[0.01] border border-white/[0.06] hover:bg-white/[0.03] hover:border-accent/30 transition-all duration-700 cursor-default group"
                        >
                           <item.icon className="w-10 h-10 mb-6 text-text-secondary/40 group-hover:text-accent transition-colors" />
                           <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-2">{item.title}</h4>
                           <p className="text-[10px] text-text-secondary font-light opacity-50">{item.desc}</p>
                        </motion.div>
                     ))}
                  </div>
               </section>

               <section>
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-secondary mb-12">Evolution Chronology</h2>
                  <div className="space-y-6">
                     {[
                       { title: "Interface Psychology: The Primal Brain", date: "May 14, 2026", score: "98%" },
                       { title: "Material Design 3 Evolution", date: "May 10, 2026", score: "100%" },
                       { title: "Advanced Typography in Motion", date: "May 2, 2026", score: "92%" }
                     ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-8 rounded-[32px] bg-white/[0.01] border border-white/[0.06] group hover:bg-white/[0.03] transition-all duration-700">
                           <div className="flex items-center gap-10">
                              <div className="text-4xl font-light text-text-secondary/10 group-hover:text-accent/20 transition-colors">
                                 0{i + 1}
                              </div>
                              <div>
                                 <h4 className="text-xl font-light text-text-primary mb-2 group-hover:text-text-primary transition-colors">{item.title}</h4>
                                 <p className="text-[10px] text-text-secondary uppercase font-bold tracking-[0.2em] opacity-40">{item.date}</p>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className="text-3xl font-light text-accent mb-1">{item.score}</p>
                              <p className="text-[10px] text-text-secondary uppercase tracking-[0.2em] font-bold opacity-30">Mastery</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </section>
            </div>
         </div>
      </main>
    </div>
  );
}

function StatRow({ label, value, icon: Icon, active }: any) {
   return (
      <div className={`flex items-center justify-between p-6 rounded-[24px] border transition-all duration-500 ${active ? 'bg-[#F5F7FA] border-[#F5F7FA] text-[#07111A] shadow-xl' : 'bg-white/[0.01] border-white/[0.06] text-text-primary'}`}>
         <div className="flex items-center gap-4">
            <Icon className={`w-5 h-5 ${active ? 'text-[#07111A]' : 'text-accent opacity-60'}`} />
            <span className="text-sm font-light tracking-wide">{label}</span>
         </div>
         <span className="text-xl font-light">{value}</span>
      </div>
   );
}
