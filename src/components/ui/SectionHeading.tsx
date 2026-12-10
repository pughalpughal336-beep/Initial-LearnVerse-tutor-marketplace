import { ReactNode } from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  dark?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''} mb-12`}
    >
      {eyebrow && (
        <span
          className={`inline-block text-xs font-bold uppercase tracking-[0.2em] rounded-full px-4 py-1.5 mb-4 ${
            dark ? 'bg-white/10 text-sky2-300' : 'bg-electric-50 text-electric-600'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl md:text-5xl font-bold ${dark ? 'text-white' : 'text-navy-800'}`}>{title}</h2>
      {subtitle && (
        <p className={`mt-4 text-base md:text-lg leading-relaxed ${dark ? 'text-navy-200' : 'text-navy-500'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
