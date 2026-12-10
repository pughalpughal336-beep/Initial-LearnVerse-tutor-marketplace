import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const base =
  'inline-flex items-center justify-center gap-2 font-display font-semibold rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-electric-300 disabled:opacity-60 disabled:pointer-events-none select-none';

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const variants = {
  primary:
    'bg-electric-500 text-white shadow-glow hover:bg-electric-600 hover:shadow-lift hover:-translate-y-0.5 active:translate-y-0 active:scale-95',
  accent:
    'bg-gradient-to-r from-orange2-400 to-orange2-500 text-white shadow-glowOrange hover:brightness-105 hover:-translate-y-0.5 active:scale-95',
  dark: 'bg-navy-800 text-white hover:bg-navy-700 hover:-translate-y-0.5 active:scale-95 shadow-soft',
  outline:
    'border-2 border-navy-800/15 text-navy-800 bg-white/60 hover:bg-white hover:border-electric-400 hover:text-electric-600 active:scale-95 backdrop-blur',
  ghostLight:
    'border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/60 active:scale-95 backdrop-blur',
  lime: 'bg-lime2-300 text-navy-800 hover:bg-lime2-400 hover:-translate-y-0.5 active:scale-95 shadow-soft',
};

interface ButtonProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  full?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  onClick,
  type = 'button',
  className = '',
  disabled,
  loading,
  full,
}: ButtonProps) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${full ? 'w-full' : ''} ${className}`;
  const content = (
    <>
      {loading && <Loader2 size={18} className="animate-spin" />}
      {children}
    </>
  );
  if (to) {
    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }} className={full ? 'w-full' : 'inline-flex'}>
        <Link to={to} className={cls} onClick={onClick}>
          {content}
        </Link>
      </motion.div>
    );
  }
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={cls}
    >
      {content}
    </motion.button>
  );
}

export function useReduced() {
  return useReducedMotion();
}
