import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import Character from '@/components/Character';
import HeroSearch from './HeroSearch';
import Button from '@/components/ui/Button';

function FloatingBit({
  children,
  className = '',
  delay = 0,
  duration = 6,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <div
      className={`absolute pointer-events-none ${className}`}
      style={{ animation: `lv-float ${duration}s ease-in-out ${delay}s infinite` }}
      aria-hidden
    >
      {children}
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yFar = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 120]);
  const yMid = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 220]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-navy-900 pt-28 pb-16"
    >
      {/* animated gradient background */}
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full bg-electric-600/30 blur-[120px]" style={reduced ? {} : { animation: 'lv-float 10s ease-in-out infinite' }} />
        <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full bg-violet2-600/25 blur-[130px]" style={reduced ? {} : { animation: 'lv-float 13s ease-in-out 2s infinite' }} />
        <div className="absolute bottom-0 left-1/3 w-[480px] h-[480px] rounded-full bg-orange2-500/15 blur-[110px]" style={reduced ? {} : { animation: 'lv-float 11s ease-in-out 4s infinite' }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(131,201,255,0.08)_1px,transparent_1px)] [background-size:36px_36px]" />
      </div>

      {/* parallax floating objects */}
      <motion.div style={{ y: yFar, opacity }} className="absolute inset-0 pointer-events-none" aria-hidden>
        <FloatingBit className="top-[18%] left-[6%] text-4xl" duration={7}>📚</FloatingBit>
        <FloatingBit className="top-[28%] right-[8%] text-3xl" delay={1.2} duration={8}>✏️</FloatingBit>
        <FloatingBit className="top-[62%] left-[10%] text-3xl" delay={0.6} duration={6.5}>🧪</FloatingBit>
        <FloatingBit className="top-[68%] right-[12%] text-4xl" delay={2} duration={7.5}>🚀</FloatingBit>
        <FloatingBit className="top-[12%] left-[42%] text-2xl" delay={1.6} duration={6}>⭐</FloatingBit>
        <FloatingBit className="top-[45%] right-[28%] text-xl" delay={0.3} duration={5.5}>➗</FloatingBit>
        <FloatingBit className="top-[75%] left-[30%] text-2xl" delay={2.4} duration={8.5}>💡</FloatingBit>
        <span className="absolute top-[22%] left-[24%] text-electric-400/60 font-display text-2xl" style={{ animation: 'lv-float 9s ease-in-out 1s infinite' }}>E = mc²</span>
        <span className="absolute top-[58%] right-[22%] text-lime2-300/50 font-display text-2xl" style={{ animation: 'lv-float 8s ease-in-out 0.4s infinite' }}>a² + b² = c²</span>
        <span className="absolute top-[82%] right-[38%] text-orange2-300/40 font-display text-xl" style={{ animation: 'lv-float 10s ease-in-out 2.2s infinite' }}>∑ f(x) dx</span>
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-[1fr_460px] gap-10 items-center">
          {/* left: copy + search */}
          <motion.div style={{ y: yMid, opacity }} className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold text-sky2-200 backdrop-blur"
            >
              <span className="w-2 h-2 rounded-full bg-lime2-300 animate-pulse-soft" />
              India's playful tutor marketplace for teens
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1]"
            >
              Your Learning Journey{' '}
              <span className="gradient-text">Starts Here!</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 text-base sm:text-lg text-navy-200 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Find expert tutors, explore your favourite subjects and achieve your learning goals with personalised
              learning.
            </motion.p>

            <div className="mt-8">
              <HeroSearch />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6 flex flex-wrap justify-center lg:justify-start gap-3"
            >
              <Button to="/subjects" variant="ghostLight" size="sm">Explore Subjects</Button>
              <Button to="/how-it-works" variant="ghostLight" size="sm">How It Works</Button>
            </motion.div>
          </motion.div>

          {/* right: characters */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="relative hidden lg:block h-[480px]"
          >
            <motion.div
              whileHover={{ scale: 1.06, rotate: -2 }}
              className="absolute left-2 top-6 w-44 z-10"
            >
              <Character name="arjun" state="wave" />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.06, rotate: 2 }}
              className="absolute right-6 top-0 w-44"
            >
              <Character name="mira" state="idle" />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="absolute left-1/2 -translate-x-1/2 bottom-4 w-40 z-10"
            >
              <Character name="byte" state="idle" />
            </motion.div>
            {/* glow ring behind */}
            <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-electric-500/20 via-violet2-500/10 to-transparent blur-2xl" aria-hidden />
          </motion.div>
        </div>

        {/* mobile characters */}
        <div className="lg:hidden flex justify-center gap-2 mt-10">
          <div className="w-24"><Character name="arjun" state="wave" /></div>
          <div className="w-24"><Character name="mira" /></div>
          <div className="w-24"><Character name="byte" /></div>
        </div>

        {/* scroll indicator */}
        <motion.a
          href="#trust"
          aria-label="Scroll down"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute left-1/2 -translate-x-1/2 -bottom-2 text-white/60 hover:text-white transition-colors"
        >
          <motion.div animate={reduced ? {} : { y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            <ArrowDown size={22} />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}
