import { motion } from 'motion/react';
import { Button, Logo } from '../components/UI';
import { ArrowRight, Play, Sparkles, Shield, Clock, Zap } from 'lucide-react';

export default function LandingView({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen selection:bg-accent/30 selection:text-white overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] bg-accent/10 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-[10%] right-[10%] w-[30vw] h-[30vw] bg-accent-secondary/10 blur-[100px] rounded-full -z-10" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-12 py-10 flex justify-between items-center">
        <Logo />
        <div className="flex items-center gap-12">
          <div className="hidden md:flex items-center gap-10">
            <a href="#" className="text-xs font-bold uppercase tracking-[0.2em] text-text-secondary hover:text-text-primary transition-colors">Manifesto</a>
            <a href="#" className="text-xs font-bold uppercase tracking-[0.2em] text-text-secondary hover:text-text-primary transition-colors">Experience</a>
            <a href="#" className="text-xs font-bold uppercase tracking-[0.2em] text-text-secondary hover:text-text-primary transition-colors">Pricing</a>
          </div>
          <Button onClick={onStart} className="px-8 bg-white/5 border border-white/10 backdrop-blur-md">Start Learning</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-12 pt-56 pb-32 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
           className="mb-8"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] text-xs font-bold uppercase tracking-[0.25em] text-accent-secondary mb-12 shadow-2xl">
            Education Reimagined for the Elite
          </span>
          <h1 className="text-[92px] leading-[0.95] font-light tracking-tighter text-text-primary mb-12 max-w-4xl">
            Quiet your mind. <br />
            <span className="font-medium italic">Amplify your potential.</span>
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto font-light leading-relaxed mb-16 opacity-0 animate-fade-in [animation-delay:400ms] fill-mode-forwards">
            ÆTHER is a cinematic learning sanctuary. No noise. No gamification. Just deep immersion, personalized roadmaps, and the pursuit of mastery.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-8 w-full justify-center"
        >
          <Button onClick={onStart} className="px-12 py-6 text-base shadow-[0_20px_50px_rgba(184,227,255,0.15)] ring-1 ring-white/20">
            Enter the Sanctuary
          </Button>
          <Button variant="secondary" className="px-12 py-6 text-base bg-white/[0.03] hover:bg-white/[0.1] backdrop-blur-3xl">
            Watch Experience
          </Button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-40 relative group"
        >
          <div className="absolute inset-0 bg-accent/20 blur-[120px] rounded-full group-hover:bg-accent/30 transition-colors duration-1000" />
          <div className="premium-card p-4 rounded-[42px] border-white/[0.1] shadow-2xl overflow-hidden">
            <div className="rounded-[28px] overflow-hidden border border-white/[0.06] relative aspect-[16/10]">
              <img 
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2000" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-10000 linear"
                alt="App Preview"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-primary via-background-primary/20 to-transparent" />
              <div className="absolute inset-0 border-[20px] border-background-secondary/50 backdrop-blur-sm pointer-events-none" />
              
              {/* Overlays */}
              <div className="absolute bottom-12 left-12 p-8 glass-panel rounded-3xl border-white/20 max-w-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">Next Lesson • 12m</span>
                </div>
                <h3 className="text-2xl font-light tracking-tight mb-4 text-text-primary">Mastering the Art of Pure Design</h3>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[65%] bg-accent shadow-[0_0_12px_rgba(184,227,255,0.4)]" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="px-12 py-40 bg-background-secondary relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-12 gap-16 items-center">
          <div className="col-span-7">
            <h2 className="text-[52px] font-light leading-[1.1] mb-12 tracking-tight">The antidote to <br/><span className="text-text-secondary font-light">cognitive clutter.</span></h2>
            <div className="space-y-12">
              <FeatureItem 
                title="Biological Focus Cycles" 
                description="Our AI adapts your learning roadmap based on your cognitive peaks and biological rhythms." 
              />
              <FeatureItem 
                title="Mastery Over Speed" 
                description="We don't reward completion. We reward deep understanding and conceptual synthesis." 
              />
              <FeatureItem 
                title="Luxury Privacy" 
                description="Your learning data is sovereign. Encrypted, private, and solely for your growth." 
              />
            </div>
          </div>
          <div className="col-span-5">
            <div className="aspect-[4/5] rounded-[48px] overflow-hidden premium-card border-white/[0.06] p-4">
               <img 
                src="https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover rounded-[36px] grayscale hover:grayscale-0 transition-all duration-1000"
                alt="Architecture"
               />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-12 py-24 border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
          <div>
            <Logo className="mb-8" />
            <p className="text-text-secondary font-light max-w-xs leading-relaxed">The last learning platform you will ever need. Crafted with love in the digital æther.</p>
          </div>
          <div className="grid grid-cols-3 gap-20">
            <FooterColumn title="Platform" links={['Experience', 'Manifesto', 'Roadmap', 'Pricing']} />
            <FooterColumn title="Studio" links={['Our Process', 'Journal', 'Support', 'Legal']} />
            <FooterColumn title="Social" links={['Twitter', 'Instagram', 'LinkedIn', 'YouTube']} />
          </div>
        </div>
        <div className="mt-24 pt-8 border-t border-white/[0.04] flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-text-secondary opacity-30">
          <span>&copy; 2024 ÆTHER SYSTEMS INC.</span>
          <span>ALL RIGHTS RESERVED.</span>
        </div>
      </footer>
    </div>
  );
}

function FeatureItem({ title, description }: { title: string, description: string }) {
  return (
    <div className="group">
      <h3 className="text-xl font-medium mb-3 group-hover:text-accent transition-colors">{title}</h3>
      <p className="text-text-secondary font-light leading-relaxed max-w-lg">{description}</p>
    </div>
  );
}

function FooterColumn({ title, links }: { title: string, links: string[] }) {
  return (
    <div className="flex flex-col gap-6">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-primary">{title}</span>
      <div className="flex flex-col gap-4">
        {links.map(link => (
          <a key={link} href="#" className="text-sm text-text-secondary hover:text-white transition-colors">{link}</a>
        ))}
      </div>
    </div>
  );
}
