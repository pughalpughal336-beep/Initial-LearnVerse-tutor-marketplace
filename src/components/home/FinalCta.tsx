import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import Character from '@/components/Character';

export default function FinalCta() {
  return (
    <section className="relative py-24 bg-navy-900 overflow-hidden">
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-electric-500/25 blur-[110px]" aria-hidden />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-orange2-500/20 blur-[100px]" aria-hidden />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <SectionHeading
          title="Your Future Is Full of Possibilities!"
          subtitle="Find your perfect tutor and take the next step towards your dreams."
          dark
        />
        <Reveal className="flex flex-wrap justify-center gap-4">
          <Button to="/find-tutors" variant="primary" size="lg">Find a Tutor</Button>
          <Button to="/become-a-tutor" variant="lime" size="lg">Become a Tutor</Button>
        </Reveal>
        <Reveal delay={0.15} className="mt-12 flex justify-center items-end gap-2">
          <div className="w-28 sm:w-36"><Character name="arjun" state="celebrate" /></div>
          <div className="w-24 sm:w-32"><Character name="byte" state="celebrate" /></div>
          <div className="w-28 sm:w-36"><Character name="mira" state="celebrate" /></div>
        </Reveal>
      </div>
    </section>
  );
}
