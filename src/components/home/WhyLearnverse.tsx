import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { Award, ShieldCheck, Target, CalendarClock, Layers, MonitorSmartphone } from 'lucide-react';

const BENEFITS = [
  { icon: Award, title: 'Experienced Tutors', text: 'Educators with years of classroom and exam-coaching experience across every major subject.', color: 'text-electric-500', bg: 'bg-electric-50' },
  { icon: ShieldCheck, title: 'Verified Educators', text: 'Identity and qualification checks before tutors earn their verified badge on the platform.', color: 'text-lime2-600', bg: 'bg-lime2-50' },
  { icon: Target, title: 'Personalised Learning', text: 'Tutors adapt pace, material and practice to each student’s goals, board and learning style.', color: 'text-orange2-500', bg: 'bg-orange2-50' },
  { icon: CalendarClock, title: 'Flexible Scheduling', text: 'Morning revisions or evening doubt-clearing — book slots that fit around school life.', color: 'text-violet2-500', bg: 'bg-violet2-50' },
  { icon: Layers, title: 'Multiple Subjects', text: 'One platform for maths, sciences, languages, coding, music, arts and competitive exams.', color: 'text-sky2-500', bg: 'bg-sky2-50' },
  { icon: MonitorSmartphone, title: 'Online and Offline Learning', text: 'Learn from home with online sessions or find trusted tutors near you for in-person classes.', color: 'text-electric-600', bg: 'bg-electric-50' },
];

export default function WhyLearnverse() {
  return (
    <section className="py-20 bg-gradient-to-b from-navy-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why LearnVerse"
          title="Built for How Teenagers Actually Learn"
          subtitle="A marketplace designed around students aged 13–19 — with the safety, flexibility and fun they deserve."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={Math.min(i * 0.05, 0.3)}>
              <div className="group h-full bg-white rounded-3xl border border-navy-100 p-6 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                <span className={`inline-flex w-12 h-12 rounded-2xl ${b.bg} ${b.color} items-center justify-center group-hover:scale-110 transition-transform`}>
                  <b.icon size={22} />
                </span>
                <h3 className="mt-4 font-display font-bold text-navy-800">{b.title}</h3>
                <p className="mt-1.5 text-sm text-navy-500 leading-relaxed">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
