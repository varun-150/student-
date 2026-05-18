import { motion } from 'motion/react';
import { Button, Card, Logo } from '../components/UI';
import { 
  Home, Search, Compass, BookOpen, Clock, 
  Settings, User, Bell, ChevronRight, Play,
  Zap, Trophy, Target, MessageSquare
} from 'lucide-react';
import { View } from '../types';

export default function DashboardView({ setView }: { setView: (v: View) => void }) {
  return (
    <div className="flex h-screen bg-background-primary text-text-primary overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-20 border-r border-white/[0.06] flex flex-col items-center py-10 z-10 bg-background-secondary/30">
        <div className="mb-16">
          <Logo className="scale-75" />
        </div>
        
        <nav className="flex-1 flex flex-col gap-10">
          <NavIcon icon={Home} active onClick={() => setView('dashboard')} />
          <NavIcon icon={Search} onClick={() => setView('discovery')} />
          <NavIcon icon={Target} onClick={() => setView('roadmap')} />
          <NavIcon icon={MessageSquare} onClick={() => setView('ai-mentor')} />
        </nav>

        <div className="w-10 h-10 rounded-full border border-white/[0.1] bg-background-elevated overflow-hidden cursor-pointer" onClick={() => setView('profile')}>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar p-12">
        <header className="flex justify-between items-center mb-16">
          <div>
            <h1 className="text-[42px] font-light tracking-tight text-text-primary leading-tight">
              Welcome back, <span className="font-medium">Alex.</span>
            </h1>
            <p className="text-text-secondary text-lg font-light">Ready for your afternoon <span className="italic">focus session</span>?</p>
          </div>
          <div className="flex items-center gap-6">
             <div className="px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse shadow-[0_0_8px_rgba(174,230,184,0.4)]"></span>
                <span className="text-sm font-medium tracking-wide text-text-secondary uppercase">Focus active • 42m remaining</span>
             </div>
             <button className="relative w-12 h-12 flex items-center justify-center rounded-full bg-white/[0.03] border border-white/[0.06] hover:bg-white/5 transition-colors">
                <Bell className="w-5 h-5 text-text-secondary" />
                <span className="absolute top-3.5 right-3.5 w-2 h-2 bg-accent rounded-full border-2 border-background-primary" />
             </button>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-8">
          {/* Main Course Progress */}
          <div className="col-span-8 flex flex-col group cursor-pointer" onClick={() => setView('video-learning')}>
            <div className="relative flex-1 rounded-[32px] overflow-hidden border border-white/[0.08] bg-background-secondary p-10 flex flex-col justify-end transition-all duration-700 hover:border-accent/30 min-h-[400px]">
              {/* Cinematic Visual Background */}
              <div className="absolute inset-0 opacity-40 overflow-hidden">
                 <img 
                    src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=2000" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-10000 linear"
                    alt="React Advanced"
                  />
                 <div className="absolute inset-0 bg-gradient-to-t from-background-secondary via-transparent to-transparent z-10"></div>
              </div>
              
              <div className="relative z-20">
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 rounded-md bg-accent/10 text-accent text-[10px] uppercase font-bold tracking-widest">Module 04</span>
                  <span className="text-text-secondary text-sm opacity-50">Advanced State Patterns</span>
                </div>
                <h2 className="text-5xl font-light leading-[1.1] mb-8 tracking-tight">The Schrodinger <br/>of React Context</h2>
                <div className="flex items-center gap-8">
                  <Button variant="primary" className="px-8 py-4 font-semibold text-sm tracking-wide">Resume Learning</Button>
                  <div className="flex flex-col gap-1">
                    <div className="w-32 h-[2px] bg-white/10 rounded-full">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '65%' }}
                        className="h-full bg-accent rounded-full shadow-[0_0_10px_rgba(184,227,255,0.4)]"
                      />
                    </div>
                    <span className="text-[11px] text-text-secondary uppercase tracking-tight">65% of concept mastered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Column */}
          <div className="col-span-4 flex flex-col gap-8">
             {/* Progress Widget */}
            <div className="flex-1 rounded-[32px] bg-background-elevated border border-white/[0.06] p-8 flex flex-col">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary">Cognitive Load</h3>
                <div className="w-2 h-2 rounded-full bg-highlight"></div>
              </div>
              <div className="flex-1 flex items-center justify-center relative">
                <svg className="w-40 h-40 transform -rotate-90">
                  <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="2" fill="transparent" className="text-white/5" />
                  <motion.circle 
                    cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="3" fill="transparent" strokeDasharray="440" 
                    initial={{ strokeDashoffset: 440 }}
                    animate={{ strokeDashoffset: 440 * (1-0.74) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-accent" 
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-light">74%</span>
                  <span className="text-[10px] text-text-secondary uppercase font-bold tracking-widest mt-1">Peak Zone</span>
                </div>
              </div>
              <div className="mt-8">
                <p className="text-xs text-text-secondary leading-relaxed italic">Your retention rate is 14% higher than yesterday. You are in optimal flow.</p>
              </div>
            </div>

            {/* AI Quick Access */}
            <div 
              onClick={() => setView('ai-mentor')}
              className="h-48 rounded-[32px] bg-gradient-to-br from-background-secondary to-background-elevated border border-white/[0.06] p-8 flex flex-col justify-between group hover:border-accent/20 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-accent" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest">Aria Assistant</span>
              </div>
              <div>
                <p className="text-text-primary text-sm font-medium">"How does closure affect the state hook performance?"</p>
                <span className="text-[11px] text-text-secondary mt-2 block">Press ⌘K to ask anything</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Context Bar */}
        <footer className="mt-12 flex justify-between items-center">
          <div className="flex gap-10">
            <div className="flex flex-col">
              <span className="text-[10px] text-text-secondary uppercase font-bold tracking-widest mb-1">Current Streak</span>
              <span className="text-lg font-medium">12 Days</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-text-secondary uppercase font-bold tracking-widest mb-1">Next Milestone</span>
              <span className="text-lg font-medium">Master Architect</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-background-primary bg-background-elevated overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=dashboard${i}`} alt="Peer" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-background-primary bg-background-elevated flex items-center justify-center text-[10px] text-text-secondary">+8</div>
            </div>
            <span className="text-xs text-text-secondary font-light">Others studying with you</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

function NavIcon({ icon: Icon, active, onClick }: { icon: any, active?: boolean, onClick?: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`cursor-pointer transition-all ${active ? 'text-accent opacity-100' : 'text-text-secondary opacity-50 hover:opacity-100 hover:text-text-primary'}`}
    >
      <Icon className="w-6 h-6" />
    </div>
  );
}
