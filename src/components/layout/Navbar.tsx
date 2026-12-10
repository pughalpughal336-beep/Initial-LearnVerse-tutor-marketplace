import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ChevronDown, GraduationCap } from 'lucide-react';
import Button from './ui/Button';
import { SUBJECTS } from '@/data/demo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Find Tutors', to: '/find-tutors' },
  { label: 'Subjects', to: '/subjects', dropdown: true },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Become a Tutor', to: '/become-a-tutor' },
  { label: 'About Us', to: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const location = useLocation();
  const isDarkHero = ['/'].includes(location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropOpen(false);
  }, [location.pathname]);

  const solid = scrolled || !isDarkHero;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solid ? 'glass shadow-soft py-2' : 'bg-transparent py-4'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span
            className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors ${
              solid ? 'bg-navy-800' : 'bg-white/15 backdrop-blur'
            }`}
          >
            <GraduationCap className={`w-6 h-6 ${solid ? 'text-lime2-300' : 'text-white'}`} />
          </span>
          <span className="leading-tight">
            <span className={`block font-display font-extrabold text-lg tracking-tight ${solid ? 'text-navy-800' : 'text-white'}`}>
              LEARNVERSE
            </span>
            <span className={`block text-[10px] font-semibold tracking-[0.18em] uppercase ${solid ? 'text-electric-500' : 'text-sky2-300'}`}>
              Discover. Learn. Achieve.
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) =>
            item.dropdown ? (
              <li key={item.label} className="relative" onMouseEnter={() => setDropOpen(true)} onMouseLeave={() => setDropOpen(false)}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1 transition-colors ${
                      isActive ? 'text-electric-600' : solid ? 'text-navy-700 hover:text-electric-600' : 'text-white/90 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                  <ChevronDown size={14} className={`transition-transform ${dropOpen ? 'rotate-180' : ''}`} />
                </NavLink>
                <AnimatePresence>
                  {dropOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[480px]"
                    >
                      <div className="glass rounded-3xl shadow-lift p-4 grid grid-cols-2 gap-1">
                        {SUBJECTS.map((s) => (
                          <Link
                            key={s.id}
                            to={`/find-tutors?subject=${s.id}`}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-electric-50 transition-colors"
                          >
                            <span className={`w-8 h-8 rounded-xl ${s.bgColor} ${s.color} flex items-center justify-center`}>
                              <span className="w-2.5 h-2.5 rounded-full bg-current" />
                            </span>
                            <span className="text-sm font-semibold text-navy-700">{s.name}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `relative px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                      isActive
                        ? solid
                          ? 'text-electric-600'
                          : 'text-white'
                        : solid
                        ? 'text-navy-700 hover:text-electric-600'
                        : 'text-white/85 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-dot"
                          className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-current"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            )
          )}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/login"
            className={`text-sm font-semibold px-4 py-2 transition-colors ${
              solid ? 'text-navy-700 hover:text-electric-600' : 'text-white/90 hover:text-white'
            }`}
          >
            Login
          </Link>
          <Button to="/signup" size="sm" variant={solid ? 'primary' : 'ghostLight'}>
            Get Started
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className={`lg:hidden p-2 rounded-xl ${solid ? 'text-navy-800' : 'text-white'}`}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden glass border-t border-white/40"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-2xl font-semibold ${
                      isActive ? 'bg-electric-50 text-electric-600' : 'text-navy-700'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="flex gap-3 pt-3">
                <Link to="/login" className="flex-1">
                  <Button variant="outline" full size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/signup" className="flex-1">
                  <Button full size="sm">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
