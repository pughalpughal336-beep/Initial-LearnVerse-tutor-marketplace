import { Award, Wallet, Clock, BookOpen, Home, ShieldCheck, Users2 } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import Character from '@/components/Character';

const BENEFITS = [
  { icon: Wallet, text: 'Set your own fees and schedule' },
  { icon: Users2, text: 'Reach thousands of motivated students' },
  { icon: Clock, text: 'Teach online, offline or both' },
  { icon: BookOpen, text: 'Free profile and demo-class tools' },
  { icon: Home, text: 'Grow your own teaching brand' },
  { icon: ShieldCheck, text: 'Verified badge builds parent trust' },
];

import { Users2 } from 'lucide-react';

export default function BecomeTutorCta() {
  return (
    <section className="py-20 bg-gradient-to-br from-electric-600 via-violet2-600 to-electric-700 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px]" aria-hidden />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange2-400/20 rounded-full blur-[90px]" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <SectionHeading
            eyebrow="For Educators"
            title="Share Your Knowledge. Inspire the Next Generation."
            subtitle="Join our growing community of educators and help students achieve their goals."
            align="left"
          />
          <ul className="grid sm:grid-cols-2 gap-3 -mt-4">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.text} delay={i * 0.05}>
                <li className="flex items-center gap-3 text-sm font-semibold text-white bg-white/10 border border-white/15 rounded-2xl px-4 py-3 backdrop-blur">
                  <b.icon size={18} className="text-lime2-300 shrink-0" />
                  {b.text}
                </li>
              </Reveal>
            ))}
          </ul>
          <div className="mt-8">
            <Button to="/become-a-tutor" variant="lime" size="lg">
              Start Tutor Registration
            </Button>
          </div>
        </div>
        <div className="hidden lg:flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full" aria-hidden />
            <Character name="dev" state="talk" className="w-80" />
          </div>
        </div>
      </div>
    </section>
  );
}
