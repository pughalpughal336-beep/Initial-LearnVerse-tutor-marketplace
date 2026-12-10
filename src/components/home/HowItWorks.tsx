import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/ui/SectionHeading';
import Character from '@/components/Character';
import { Search, Users, CalendarCheck, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    icon: Search,
    title: 'Explore',
    text: 'Find your favourite subject from 11+ categories, from maths to music.',
    character: 'arjun' as const,
    state: 'point' as const,
  },
  {
    icon: Users,
    title: 'Discover',
    text: 'Compare experienced, verified tutors by reviews, fees and teaching style.',
    character: 'mira' as const,
    state: 'think' as const,
  },
  {
    icon: CalendarCheck,
    title: 'Connect',
    text: 'Book a free-style demo class in a few taps. No commitment needed.',
    character: 'byte' as const,
    state: 'talk' as const,
  },
  {
    icon: Rocket,
    title: 'Learn',
    text: 'Start your learning journey and watch your confidence rocket.',
    character: 'dev' as const,
    state: 'celebrate' as const,
  },
];

export default function HowItWorks() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.step-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, rotate: i % 2 === 0 ? -2 : 2 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 82%' },
          }
        );
      });
      gsap.to('.hiw-orbit', {
        rotate: 360,
        duration: 40,
        repeat: -1,
        ease: 'none',
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative py-24 bg-navy-900 overflow-hidden">
      <div
        className="hiw-orbit absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full border border-dashed border-electric-500/20"
        aria-hidden
      />
      <div className="absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-violet2-600/20 blur-[100px]" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="How It Works"
          title="Your Learning Journey in Four Simple Steps"
          subtitle="From curious to confident — here is how thousands of students (in our demo universe) find their perfect tutor."
          dark
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, i) => (
            <div key={step.title} className="step-card relative bg-navy-800/60 backdrop-blur border border-white/10 rounded-3xl p-6 hover:border-electric-400/40 transition-colors">
              <span className="absolute -top-4 left-6 font-display text-5xl font-extrabold text-white/10">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex justify-center h-32 -mt-2">
                <Character name={step.character} state={step.state} className="w-24" />
              </div>
              <span className="inline-flex w-10 h-10 rounded-xl bg-electric-500/20 text-electric-300 items-center justify-center">
                <step.icon size={20} />
              </span>
              <h3 className="mt-3 font-display font-bold text-white text-lg">{step.title}</h3>
              <p className="mt-1.5 text-sm text-navy-300 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/how-it-works"
            className="text-sm font-bold text-sky2-300 hover:text-white transition-colors"
          >
            See the full journey →
          </Link>
        </div>
      </div>
    </section>
  );
}
