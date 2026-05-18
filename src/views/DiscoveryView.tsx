import { motion } from 'motion/react';
import { Search, Filter, Star, TrendingUp, ChevronLeft, ArrowRight, User } from 'lucide-react';
import { Button, Card, Logo } from '../components/UI';
import { View } from '../types';

export default function DiscoveryView({ setView }: { setView: (v: View) => void }) {
  const categories = ["All", "Design", "Development", "Psychology", "Business", "Humanities"];

  return (
    <div className="flex h-screen bg-background-primary text-text-primary overflow-hidden">
      {/* Mini Sidebar */}
      <aside className="w-20 border-r border-white/[0.06] flex flex-col items-center py-12 gap-12 bg-background-secondary/30">
         <Logo className="scale-75" />
         <div className="flex-1 flex flex-col gap-10">
            <button onClick={() => setView('dashboard')} className="p-3 rounded-xl text-text-secondary hover:text-text-primary transition-all group">
              <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <button className="p-3 rounded-xl text-accent transition-all">
              <Search className="w-6 h-6" />
            </button>
         </div>
      </aside>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
        <header className="px-16 pt-16 pb-12">
           <h1 className="text-[52px] font-light tracking-tight mb-10 leading-tight">
             What will you <br /><span className="font-medium italic">master today?</span>
           </h1>
           
           <div className="flex flex-col md:flex-row gap-6 max-w-4xl">
              <div className="flex-1 relative group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary/40 group-focus-within:text-accent transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search for wisdom, skills, or mentors..." 
                  className="w-full pl-16 pr-8 py-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] focus:border-accent/30 outline-none transition-all placeholder:text-text-secondary/30 font-light"
                />
              </div>
              <Button variant="secondary" className="px-8 bg-white/[0.03] border-white/[0.06]">
                <Filter className="w-5 h-5 mr-3" /> Filter Experience
              </Button>
           </div>

           <div className="flex gap-4 mt-12 overflow-x-auto no-scrollbar pb-2">
              {categories.map((c, i) => (
                <button 
                  key={c} 
                  className={`px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border transition-all duration-500 ${i === 0 ? 'bg-[#F5F7FA] text-[#07111A] border-[#F5F7FA] shadow-xl' : 'border-white/[0.06] text-text-secondary hover:border-white/20'}`}
                >
                  {c}
                </button>
              ))}
           </div>
        </header>

        <section className="px-16 space-y-24">
          {/* Trending */}
          <div>
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-secondary flex items-center gap-3">
                <TrendingUp className="w-4 h-4 text-accent" /> Trending Experience
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
               {[
                 { title: "Neuroscience of Deep Work", instructor: "Dr. Elena Vance", category: "Psychology", students: "12k", rating: "4.9", image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800" },
                 { title: "Systems Thinking for Master Designers", instructor: "Marcus Thorne", category: "Design", students: "8k", rating: "4.8", image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800" },
                 { title: "The Art of Stoic Leadership", instructor: "Julian Aris", category: "Business", students: "22k", rating: "5.0", image: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=800" }
               ].map((course, i) => (
                 <CourseCard key={i} {...course} onClick={() => setView('course-detail')} />
               ))}
            </div>
          </div>

          {/* Personalized Banner */}
          <div className="premium-card p-1 bg-accent/5 overflow-hidden flex flex-col md:flex-row border-accent/10">
            <div className="md:w-[40%] p-12 bg-white/[0.02] flex flex-col justify-center">
               <span className="text-[10px] font-bold text-accent uppercase tracking-[0.3em] mb-4">Neural Pulse Adaptation</span>
               <h3 className="text-3xl font-light tracking-tight mb-6 leading-tight">Your Personal Path <br /> <span className="font-medium italic text-text-primary">to Mastery.</span></h3>
               <p className="text-sm text-text-secondary font-light leading-relaxed mb-10 max-w-sm">We've mapped your cognitive patterns to suggest the most efficient route for deep intellectual synthesis.</p>
               <Button onClick={() => setView('roadmap')} className="w-fit px-8 py-4 shadow-[0_20px_40px_rgba(184,227,255,0.1)]">Initialize Roadmap</Button>
            </div>
            <div className="md:w-[60%] p-8 grid grid-cols-2 gap-6 items-center">
               <div className="aspect-[4/3] rounded-[32px] overflow-hidden group cursor-pointer border border-white/[0.06] relative">
                  <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute inset-0 bg-black/40 p-6 flex flex-col justify-end">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-accent mb-1">Architecture</span>
                    <p className="text-sm font-medium">Pure Systems Design</p>
                  </div>
               </div>
               <div className="aspect-[4/3] rounded-[32px] overflow-hidden group cursor-pointer border border-white/[0.06] relative">
                  <img src="https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute inset-0 bg-black/40 p-6 flex flex-col justify-end">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#FED766] mb-1">Psychology</span>
                    <p className="text-sm font-medium">Cognitive Load Theory</p>
                  </div>
               </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function CourseCard({ title, instructor, category, students, rating, image, onClick }: any) {
  return (
    <Card className="flex flex-col group p-4 bg-white/[0.01] hover:bg-white/[0.03] transition-all" onClick={onClick}>
      <div className="aspect-[4/3] rounded-[24px] overflow-hidden relative mb-6 border border-white/[0.06]">
         <img src={image} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" />
         <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[9px] font-bold text-white uppercase tracking-[0.2em]">
           {category}
         </div>
      </div>
      <div className="px-2">
        <h3 className="text-xl font-light tracking-tight mb-2 group-hover:text-text-primary transition-colors leading-tight">{title}</h3>
        <p className="text-xs text-text-secondary mb-6 font-light italic opacity-60">with {instructor}</p>
        <div className="flex items-center justify-between pt-6 border-t border-white/[0.06]">
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-[10px] text-text-secondary font-bold uppercase tracking-widest leading-none opacity-40">
                 <User className="w-3.5 h-3.5" /> {students}
              </div>
              <div className="flex items-center gap-2 text-[10px] text-[#FED766] font-bold uppercase tracking-widest leading-none">
                 <Star className="w-3.5 h-3.5 fill-[#FED766]" /> {rating}
              </div>
           </div>
           <ArrowRight className="w-4 h-4 text-text-secondary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-accent" />
        </div>
      </div>
    </Card>
  );
}
