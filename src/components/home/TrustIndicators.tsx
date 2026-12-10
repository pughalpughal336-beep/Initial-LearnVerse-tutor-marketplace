import { UserRound, BookOpen, MessageSquare, LayoutGrid } from 'lucide-react';
import { CountUp } from '@/components/ui/Reveal';

const STATS = [
  { icon: UserRound, label: 'Expert Tutors', value: 12500, suffix: '+' },
  { icon: BookOpen, label: 'Learning Subjects', value: 1100, suffix: '+' },
  { icon: MessageSquare, label: 'Student Enquiries', value: 84000, suffix: '+' },
  { icon: LayoutGrid, label: 'Learning Categories', value: 60, suffix: '+' },
];

export default function TrustIndicators() {
  return (
    <section id="trust" className="relative py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map(({ icon: Icon, label, value, suffix }) => (
            <div
              key={label}
              className="rounded-3xl bg-gradient-to-b from-navy-50 to-white border border-navy-100 p-6 text-center shadow-soft hover:shadow-card transition-shadow"
            >
              <span className="inline-flex w-12 h-12 rounded-2xl bg-electric-50 text-electric-600 items-center justify-center mb-3">
                <Icon size={22} />
              </span>
              <p className="font-display text-3xl font-extrabold text-navy-800">
                <CountUp target={value} />
                {suffix}
              </p>
              <p className="text-sm text-navy-500 mt-1 font-medium">{label}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-[11px] text-navy-400 mt-4">
          Illustrative demo statistics — not actual company data.
        </p>
      </div>
    </section>
  );
}
