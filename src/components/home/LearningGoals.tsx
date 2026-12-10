import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { LEARNING_GOALS } from '@/data/demo';

function IconByName({ name, className }: { name: string; className?: string }) {
  const Icon = (Icons as Record<string, Icons.LucideIcon>)[name] ?? Icons.Bookmark;
  return <Icon className={className} />;
}

export default function LearningGoals() {
  return (
    <section className="py-20 bg-navy-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Learning Goals"
          title="Every Goal Deserves the Right Guidance"
          subtitle="Whether it is boards, entrances or building fundamentals — pick your goal and we will match you with the right experts."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {LEARNING_GOALS.map((g, i) => (
            <Reveal key={g.name} delay={Math.min(i * 0.04, 0.3)}>
              <Link
                to={`/find-tutors?goal=${encodeURIComponent(g.name)}`}
                className="group flex flex-col items-center text-center bg-white rounded-3xl border border-navy-100 p-5 shadow-soft hover:shadow-card hover:-translate-y-1 hover:border-electric-200 transition-all duration-300"
              >
                <span className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-br from-electric-500 to-violet2-500 text-white items-center justify-center group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300">
                  <IconByName name={g.icon} className="w-5.5 h-5.5 w-6 h-6" />
                </span>
                <h3 className="mt-3 font-display font-bold text-navy-800">{g.name}</h3>
                <p className="text-xs text-navy-500 mt-0.5">{g.blurb}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
