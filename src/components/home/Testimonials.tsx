import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { TESTIMONIALS } from '@/data/demo';

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.t-card');
    const w = card ? card.offsetWidth + 20 : 340;
    el.scrollBy({ left: dir * w, behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Testimonials"
            title="Real Learning. Real Experiences."
            subtitle="Sample stories from our demo community. Not real customer reviews."
            align="left"
          />
          <div className="hidden md:flex gap-2 shrink-0">
            <button onClick={() => scrollBy(-1)} aria-label="Previous testimonials" className="w-11 h-11 rounded-full border-2 border-navy-100 flex items-center justify-center hover:border-electric-400 hover:text-electric-600 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => scrollBy(1)} aria-label="Next testimonials" className="w-11 h-11 rounded-full border-2 border-navy-100 flex items-center justify-center hover:border-electric-400 hover:text-electric-600 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div ref={trackRef} className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-4 px-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.3) }}
              className="t-card snap-start shrink-0 w-[85%] sm:w-[400px] bg-gradient-to-b from-navy-50 to-white rounded-3xl border border-navy-100 p-6 shadow-soft relative"
            >
              <Quote size={32} className="text-electric-200 absolute top-5 right-6" aria-hidden />
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    size={15}
                    className={s < t.rating ? 'text-orange2-400 fill-orange2-400' : 'text-navy-200'}
                  />
                ))}
              </div>
              <p className="mt-4 text-sm text-navy-700 leading-relaxed min-h-[88px]">“{t.text}”</p>
              <div className="mt-5 flex items-center gap-3">
                <img
                  src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${t.seed}&backgroundColor=b6e3f4,c0aede,d1d4f9`}
                  alt={`${t.name} avatar`}
                  loading="lazy"
                  className="w-11 h-11 rounded-full bg-electric-50"
                />
                <div>
                  <p className="font-display font-bold text-navy-800 text-sm">{t.name}</p>
                  <p className="text-xs text-navy-500">{t.class} · {t.subject}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
