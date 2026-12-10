import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';
import { SUBJECTS } from '@/data/demo';

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-lime2-300" />
            </span>
            <span>
              <span className="block font-display font-extrabold text-lg text-white tracking-tight">LEARNVERSE</span>
              <span className="block text-[10px] font-semibold tracking-[0.18em] uppercase text-sky2-300">
                Discover. Learn. Achieve.
              </span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-navy-300 max-w-sm">
            LearnVerse connects teenage learners with expert, verified tutors across India — online and offline. Sample
            demonstration platform; tutor statistics and reviews shown are illustrative demo data.
          </p>
          <div className="mt-6 flex gap-3">
            {[Twitter, Instagram, Youtube, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social media link"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-electric-500 flex items-center justify-center transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-white mb-4">Explore</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/find-tutors" className="hover:text-white transition-colors">Find Tutors</Link></li>
            <li><Link to="/subjects" className="hover:text-white transition-colors">Subjects</Link></li>
            <li><Link to="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
            <li><Link to="/become-a-tutor" className="hover:text-white transition-colors">Become a Tutor</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white mb-4">Popular Subjects</h4>
          <ul className="space-y-2.5 text-sm">
            {SUBJECTS.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link to={`/find-tutors?subject=${s.id}`} className="hover:text-white transition-colors">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2.5"><Mail size={16} className="text-sky2-300" /> hello@learnverse.example</li>
            <li className="flex items-center gap-2.5"><Phone size={16} className="text-sky2-300" /> +91 00000 00000</li>
            <li className="flex items-start gap-2.5"><MapPin size={16} className="text-sky2-300 mt-0.5" /> Demo address, Bengaluru, India</li>
          </ul>
          <ul className="mt-6 space-y-2.5 text-sm">
            <li><Link to="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms and Conditions</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 text-xs text-navy-400 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} LearnVerse. Demo platform — all tutor data is illustrative.</span>
          <span>Discover. Learn. Achieve.</span>
        </div>
      </div>
    </footer>
  );
}
