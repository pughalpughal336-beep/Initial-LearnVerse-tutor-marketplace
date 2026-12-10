import { Link } from 'react-router-dom';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import TutorCard from '@/components/TutorCard';
import { TUTORS } from '@/data/demo';

export default function FeaturedTutors() {
  const featured = TUTORS.slice(0, 6);
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Featured Tutors"
          title="Meet Your Learning Experts"
          subtitle="Experienced educators, verified credentials and reviews from real students in our demo data."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((t, i) => (
            <TutorCard key={t.id} tutor={t} index={i} />
          ))}
        </div>
        <Reveal className="text-center mt-10">
          <Button to="/find-tutors" variant="dark" size="lg">
            Browse All Tutors
          </Button>
        </Reveal>
        <p className="text-center text-[11px] text-navy-400 mt-4">
          Sample tutor profiles shown for demonstration. Link opens a representative demo profile.
        </p>
      </div>
    </section>
  );
}
