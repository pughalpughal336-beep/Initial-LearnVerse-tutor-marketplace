import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/layout/ScrollToTop';
import Home from '@/pages/Home';
import FindTutors from '@/pages/FindTutors';
import TutorProfile from '@/pages/TutorProfile';
import BookDemo from '@/pages/BookDemo';
import BecomeTutor from '@/pages/BecomeTutor';
import About from '@/pages/About';
import Subjects from '@/pages/Subjects';
import HowItWorksPage from '@/pages/HowItWorks';
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';
import SimplePages from '@/pages/SimplePages';
import NotFound from '@/pages/NotFound';

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageShell><Home /></PageShell>} />
        <Route path="/find-tutors" element={<PageShell><FindTutors /></PageShell>} />
        <Route path="/tutors/:slug" element={<PageShell><TutorProfile /></PageShell>} />
        <Route path="/tutors/:slug/book" element={<PageShell><BookDemo /></PageShell>} />
        <Route path="/become-a-tutor" element={<PageShell><BecomeTutor /></PageShell>} />
        <Route path="/about" element={<PageShell><About /></PageShell>} />
        <Route path="/subjects" element={<PageShell><Subjects /></PageShell>} />
        <Route path="/how-it-works" element={<PageShell><HowItWorksPage /></PageShell>} />
        <Route path="/login" element={<PageShell><Login /></PageShell>} />
        <Route path="/signup" element={<PageShell><Signup /></PageShell>} />
        <Route path="/faq" element={<PageShell><SimplePages page="faq" /></PageShell>} />
        <Route path="/privacy" element={<PageShell><SimplePages page="privacy" /></PageShell>} />
        <Route path="/terms" element={<PageShell><SimplePages page="terms" /></PageShell>} />
        <Route path="*" element={<PageShell><NotFound /></PageShell>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  useEffect(() => {
    import('@/animations/characterKeyframes');
  }, []);
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}
