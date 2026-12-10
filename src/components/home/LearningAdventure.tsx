import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FlaskConical, Code2, Languages, Palette, Sigma, Rocket } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Character from '@/components/Character';

const WORLDS = [
  { id: 'mathematics', name: 'Mathematics World', icon: Sigma, desc: 'Numbers, logic and puzzles', pos: 'lg:top-8 lg:left-[8%]', color: 'from-electric-500/30 to-electric-500/5' },
  { id: 'physics', name: 'Science Laboratory', icon: FlaskConical, desc: 'Experiments and discoveries', pos: 'lg:top-24 lg:left-[30%]', color: 'from-violet2-500/30 to-violet2-500/5' },
  { id: 'programming', name: 'Coding Space', icon: Code2, desc: 'Build games, apps and websites', pos: 'lg:bottom-16 lg:right-[30%]', color: 'from-sky2-500/30 to-sky2-500/5' },
  { id: 'spoken-english', name: 'Language World', icon: Languages, desc: 'Speak with confidence', pos: 'lg:bottom-8 lg:right-[8%]', color: 'from-orange2-500/30 to-orange2-500/5' },
  { id: 'arts', name: 'Creative Arts World', icon: Palette, desc: 'Sketch, paint and design', pos: 'lg:top-1/2 lg:left-[2%]', color: 'from-lime2-500/30 to-lime2-500/5' },
];

export default function LearningAdventure() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yA = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yB = useTransform(scrollYProgress, [0, 1], [120, -40]);

  return (
    <section ref={ref} className="relative py-24 bg-navy-900 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(82,123,255,0.15),transparent_50%)]" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Learning Adventure"
          title="Choose Your World"
          subtitle="Every subject is a world to explore. Pick an island and meet the tutors who live there."
          dark
        />

        <div className="relative min-h-[540px] hidden lg:block">
          {/* character centre stage */}
          <motion.div style={{ y: yA }} className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10">
            <div className="relative">
              <div className="absolute inset-0 bg-electric-500/20 blur-3xl rounded-full scale-150" aria-hidden />
              <Character name="byte" state="wave" className="w-52" />
            </div>
          </motion.div>
          <motion.div style={{ y: yB }} className="absolute left-[38%] bottom-2 z-10">
            <Character name="dev" state="jump" className="w-32" />
          </motion.div>
          <motion.div style={{ y: yA }} className="absolute right-[36%] top-0 z-10">
            <Character name="mira" state="idle" className="w-32" />
          </motion.div>

          {/* floating world islands */}
          {WORLDS.map((w) => (
            <motion.div key={w.id} style={{ y: yB }} className={`absolute ${w.pos}`}>
              <Link
                to={`/find-tutors?subject=${w.id}`}
                className={`group flex items-center gap-3 rounded-3xl bg-gradient-to-br ${w.color} glass-dark border border-white/10 px-5 py-4 shadow-lift hover:scale-105 hover:border-white/25 transition-all duration-300 w-60`}
              >
                <span className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-sky2-300 group-hover:text-lime2-300 group-hover:rotate-6 transition-all">
                  <w.icon size={22} />
                </span>
                <span>
                  <span className="block font-display font-bold text-white text-sm">{w.name}</span>
                  <span className="block text-xs text-navy-300">{w.desc}</span>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* mobile: simple cards */}
        <div className="lg:hidden grid gap-3">
          {WORLDS.map((w) => (
            <Link
              key={w.id}
              to={`/find-tutors?subject=${w.id}`}
              className="flex items-center gap-3 rounded-3xl glass-dark border border-white/10 px-5 py-4"
            >
              <span className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-sky2-300">
                <w.icon size={22} />
              </span>
              <span>
                <span className="block font-display font-bold text-white text-sm">{w.name}</span>
                <span className="block text-xs text-navy-300">{w.desc}</span>
              </span>
            </Link>
          ))}
          <div className="flex justify-center pt-2">
            <Link to="/find-tutors" className="flex items-center gap-2 text-sm font-bold text-lime2-300">
              <Rocket size={16} /> Launch your adventure
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
