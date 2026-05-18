/**
 * Reusable UI components with premium styling
 */
import React, { ReactNode } from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'glass';
  className?: string;
  icon?: LucideIcon;
  disabled?: boolean;
}

export function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  icon: Icon,
  disabled 
}: ButtonProps) {
  const baseStyles = "relative inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group tracking-wide text-sm";
  
  const variants = {
    primary: "bg-[#F5F7FA] text-[#07111A] hover:scale-[1.02] active:scale-[0.98] shadow-2xl",
    secondary: "bg-white/[0.03] text-text-primary hover:bg-white/5 border border-white/[0.06]",
    ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-white/5",
    glass: "glass-panel text-text-primary hover:bg-white/10"
  };

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ y: 1 }}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </motion.button>
  );
}

export function Card({ children, className = "", onClick, hover = true }: { children: ReactNode, className?: string, onClick?: () => void, hover?: boolean }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : {}}
      onClick={onClick}
      className={`premium-card p-8 flex flex-col ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function Input({ label, ...props }: { label?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-2">
      {label && <label className="text-xs font-bold uppercase tracking-[0.15em] text-text-secondary ml-1">{label}</label>}
      <input
        {...props}
        className="w-full px-5 py-3.5 bg-white/[0.03] border border-white/[0.06] rounded-2xl focus:outline-none focus:border-accent/30 focus:bg-white/[0.05] transition-all text-text-primary placeholder:text-text-secondary/30 font-light"
      />
    </div>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 group cursor-pointer ${className}`}>
      <div className="relative w-10 h-10 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-accent to-accent-secondary rounded-xl rotate-45 group-hover:rotate-90 transition-transform duration-500 shadow-[0_0_20px_rgba(184,227,255,0.2)]" />
        <div className="relative w-4 h-4 bg-background-primary rounded-full group-hover:scale-75 transition-transform duration-500" />
      </div>
      <span className="font-display font-medium text-2xl tracking-tight text-[#F5F7FA]">ÆTHER</span>
    </div>
  );
}
