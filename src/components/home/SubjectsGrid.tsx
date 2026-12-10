import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { SUBJECTS } from '@/data/demo';

function IconByName({ name, className }: { name: string; className?: string }) {
  const Icon = (Icons as Record<string, Icons.LucideIcon>)[name] ?? Icons.BookOpen;
  return <Icon className={className} />;
}

export default function SubjectsGrid() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-navy-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Subjects"
          title="Explore What You Love to Learn"
          subtitle="From core academics to creative arts and coding — find expert tutors for every subject you are curious about."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {SUBJECTS.map((s, i) => (
            <Reveal key={s.id} delay={Math.min(i * 0.05, 0.35)}>
              <Link
                to={`/find-tutors?subject=${s.id}`}
                className="group block h-full bg-white rounded-3xl border border-navy-100 p-6 shadow-soft hover:shadow-lift hover:-translate-y-1.5 transition-all duration-300"
              >
                <span
                  className={`inline-flex w-14 h-14 rounded-2xl ${s.bgColor} ${s.color} items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}
                >
                  <IconByName name={s.icon} className="w-7 h-7" />
                </span>
                <h3 className="mt-4 font-display font-bold text-navy-800 text-lg">{s.name}</h3>
                <p className="mt-1.5 text-sm text-navy-500 leading-relaxed">{s.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-electric-600 group-hover:gap-2.5 transition-all">
                  Explore
                  <span aria-hidden>→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
