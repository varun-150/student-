import { useState } from 'react';
import { motion } from 'motion/react';
import { Github, Chrome } from 'lucide-react';
import { Button, Input, Logo } from '../components/UI';
import { View } from '../types';

export default function AuthView({ setView }: { setView: (v: View) => void }) {
  const [step, setStep] = useState<'login' | 'signup'>('login');

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden bg-background-primary">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-accent/5 blur-[120px] rounded-full -z-10" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg"
      >
        <div className="text-center mb-16">
          <Logo className="justify-center mb-12 scale-125" />
          <h1 className="text-[42px] font-light tracking-tight text-text-primary mb-4 leading-tight">
            {step === 'login' ? 'Welcome Back' : 'Join the Sanctuary'}
          </h1>
          <p className="text-text-secondary font-light">Enter your credentials to continue your evolution.</p>
        </div>

        <div className="premium-card p-12 space-y-8 bg-background-secondary/30 backdrop-blur-2xl">
          <div className="space-y-6">
            <Input label="Email Address" placeholder="alex@aether.com" type="email" />
            <Input label="Access Key" placeholder="••••••••" type="password" />
          </div>

          <Button 
            className="w-full py-5 text-base shadow-[0_20px_50px_rgba(184,227,255,0.1)]" 
            onClick={() => setView('onboarding')}
          >
            {step === 'login' ? 'Access Journey' : 'Begin Evolution'}
          </Button>

          <div className="relative flex items-center justify-center py-4">
            <div className="absolute inset-x-0 h-[1px] bg-white/[0.06]" />
            <span className="relative px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary bg-[#07111A]">Secure Gateway</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="secondary" className="py-4">
              <Github className="w-4 h-4 mr-2" /> GitHub
            </Button>
            <Button variant="secondary" className="py-4">
              <Chrome className="w-4 h-4 mr-2" /> Google
            </Button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <button 
            onClick={() => setStep(step === 'login' ? 'signup' : 'login')}
            className="text-xs font-bold uppercase tracking-[0.2em] text-text-secondary hover:text-accent transition-colors"
          >
            {step === 'login' ? "Don't have an account? Sign up" : "Already a member? Sign in"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
