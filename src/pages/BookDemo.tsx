import { useMemo, useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import {
  ChevronLeft, ChevronRight, CalendarDays, Clock, User, CheckCircle2, AlertCircle, PartyPopper,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Character from '@/components/Character';
import { TUTORS, TIME_SLOTS, ALL_CLASSES } from '@/data/demo';

const STEP_TITLES = ['Subject', 'Date', 'Time', 'Details', 'Confirm'];

function nextDays(count: number) {
  const out: Date[] = [];
  const d = new Date();
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) out.push(new Date(d));
  }
  return out;
}

export default function BookDemo() {
  const { slug } = useParams<{ slug: string }>();
  const tutor = TUTORS.find((t) => t.slug === slug);
  const [step, setStep] = useState(0);
  const [subject, setSubject] = useState('');
  const [cls, setCls] = useState('');
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState('');
  const [details, setDetails] = useState({ student: '', parent: '', email: '', phone: '', notes: '' });
  const [saving, setSaving] = useState(false);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const days = useMemo(() => nextDays(10), []);

  if (!tutor) return <Navigate to="/find-tutors" replace />;

  const canNext =
    (step === 0 && !!subject) ||
    (step === 1 && !!date) ||
    (step === 2 && !!time) ||
    step === 3;

  const back = () => setStep((s) => Math.max(0, s - 1));
  const next = () => {
    setError('');
    if (step === 3) {
      if (!details.student.trim() || !details.email.trim() || !details.phone.trim()) {
        setError('Student name, email and phone are required.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) {
        setError('Please enter a valid email address.');
        return;
      }
      setStep(4);
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const confirm = async () => {
    setSaving(true);
    setError('');
    const { data, error: dbError } = await supabase
      .from('bookings')
      .insert({
        tutor_name: tutor.name,
        subject,
        mode: tutor.modes.includes('online') ? 'online' : 'offline',
        booking_date: date,
        booking_time: time,
        student_name: details.student.trim(),
        student_class: cls || null,
        parent_name: details.parent.trim() || null,
        email: details.email.trim(),
        phone: details.phone.trim(),
      })
      .select('id')
      .maybeSingle();
    setSaving(false);
    if (dbError || !data) {
      setError('We could not save your booking. Please try again in a moment.');
      return;
    }
    setConfirmedId(data.id);
  };

  if (confirmedId) {
    return (
      <div className="min-h-screen bg-navy-900 flex items-center justify-center py-24 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="max-w-lg w-full bg-navy-800/70 backdrop-blur border border-white/10 rounded-3xl p-8 text-center"
        >
          <div className="flex justify-center items-end gap-1">
            <div className="w-36"><Character name="arjun" state="celebrate" /></div>
            <div className="w-32"><Character name="byte" state="celebrate" /></div>
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="inline-flex w-14 h-14 rounded-full bg-lime2-300 items-center justify-center mt-2"
          >
            <PartyPopper className="text-navy-800" size={26} />
          </motion.div>
          <h1 className="font-display text-2xl font-extrabold text-white mt-4">Demo Class Booked!</h1>
          <p className="text-navy-300 text-sm mt-2 leading-relaxed">
            {tutor.name.split(' ')[0]} will take your <strong className="text-white">{subject}</strong> demo on{' '}
            <strong className="text-white">{new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</strong> at{' '}
            <strong className="text-white">{time}</strong>. A confirmation has been recorded{details.parent ? ` and ${details.parent.split(' ')[0]} (guardian) is copied on updates` : ''}.
          </p>
          <p className="text-[11px] text-navy-400 mt-3">Booking reference: {confirmedId.slice(0, 8).toUpperCase()}</p>
          <div className="flex gap-3 justify-center mt-6">
            <Button to={`/tutors/${tutor.slug}`} variant="ghostLight" size="sm">Back to Profile</Button>
            <Button to="/find-tutors" variant="lime" size="sm">Find More Tutors</Button>
          </div>
        </motion.div>
      </div>
    );
  }

  const inputCls =
    'w-full rounded-xl border-2 border-navy-100 px-3.5 py-2.5 text-sm focus:border-electric-400 bg-white';

  return (
    <div className="bg-navy-50 min-h-screen pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <Link to={`/tutors/${tutor.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-500 hover:text-electric-600">
          <ChevronLeft size={16} /> Back to profile
        </Link>

        <div className="mt-4 bg-white rounded-3xl border border-navy-100 shadow-card overflow-hidden">
          {/* header */}
          <div className="bg-gradient-to-r from-electric-500 to-violet2-500 p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-sky2-200">Book a Demo Class</p>
            <h1 className="font-display text-2xl font-extrabold mt-1">with {tutor.name}</h1>
            {/* progress */}
            <div className="flex items-center gap-1.5 mt-5">
              {STEP_TITLES.map((t, i) => (
                <div key={t} className="flex-1">
                  <div className={`h-1.5 rounded-full transition-colors ${i <= step ? 'bg-lime2-300' : 'bg-white/25'}`} />
                  <p className={`text-[10px] font-bold mt-1.5 ${i === step ? 'text-lime2-300' : 'text-white/50'}`}>
                    {i + 1}. {t}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
              >
                {step === 0 && (
                  <div>
                    <h2 className="font-display font-bold text-navy-800 flex items-center gap-2"><BookMarked /> Choose subject & class</h2>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {tutor.subjects.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSubject(s)}
                          className={`rounded-full px-4 py-2.5 text-sm font-bold border-2 transition-all ${
                            subject === s ? 'bg-electric-500 border-electric-500 text-white shadow-glow' : 'bg-white border-navy-100 text-navy-600 hover:border-electric-300'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs font-bold uppercase text-navy-400 mt-5 mb-2">Student class (optional)</p>
                    <div className="flex flex-wrap gap-2">
                      {ALL_CLASSES.map((c) => (
                        <button
                          key={c}
                          onClick={() => setCls(cls === c ? '' : c)}
                          className={`rounded-full px-3.5 py-2 text-xs font-bold border-2 transition-all ${
                            cls === c ? 'bg-violet2-500 border-violet2-500 text-white' : 'bg-white border-navy-100 text-navy-600 hover:border-violet2-300'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <h2 className="font-display font-bold text-navy-800 flex items-center gap-2"><CalendarDays size={20} className="text-electric-500" /> Pick a date</h2>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 mt-4">
                      {days.map((d) => {
                        const iso = d.toISOString().slice(0, 10);
                        const active = date === iso;
                        return (
                          <button
                            key={iso}
                            onClick={() => setDate(iso)}
                            className={`rounded-2xl border-2 p-3 text-center transition-all ${
                              active ? 'bg-electric-500 border-electric-500 text-white shadow-glow' : 'bg-white border-navy-100 hover:border-electric-300'
                            }`}
                          >
                            <span className={`block text-[10px] font-bold uppercase ${active ? 'text-sky2-200' : 'text-navy-400'}`}>
                              {d.toLocaleDateString('en-IN', { weekday: 'short' })}
                            </span>
                            <span className="block font-display font-extrabold text-lg">{d.getDate()}</span>
                            <span className={`block text-[10px] ${active ? 'text-sky2-200' : 'text-navy-400'}`}>
                              {d.toLocaleDateString('en-IN', { month: 'short' })}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="font-display font-bold text-navy-800 flex items-center gap-2"><Clock size={20} className="text-electric-500" /> Choose a time slot</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-4">
                      {tutor.availability
                        .flatMap((a) => a.split(',').map((s) => s.trim()))
                        .concat(['5–6 PM', '6–7 PM'])
                        .slice(0, 8)
                        .map((slot) => (
                          <button
                            key={slot}
                            onClick={() => setTime(slot)}
                            className={`rounded-2xl border-2 px-4 py-3 text-sm font-bold transition-all ${
                              time === slot ? 'bg-electric-500 border-electric-500 text-white shadow-glow' : 'bg-white border-navy-100 hover:border-electric-300'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h2 className="font-display font-bold text-navy-800 flex items-center gap-2"><User size={20} className="text-electric-500" /> Student & guardian details</h2>
                    <div className="grid sm:grid-cols-2 gap-3 mt-4">
                      <input placeholder="Student full name *" value={details.student} onChange={(e) => setDetails({ ...details, student: e.target.value })} className={inputCls} />
                      <select value={cls} onChange={(e) => setDetails({ ...details })} disabled className={`${inputCls} opacity-50`}>
                        <option>{cls || 'Class not set'}</option>
                      </select>
                      <input placeholder="Parent/guardian name" value={details.parent} onChange={(e) => setDetails({ ...details, parent: e.target.value })} className={inputCls} />
                      <input placeholder="Email *" type="email" value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} className={inputCls} />
                      <input placeholder="Phone *" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} className={inputCls} />
                    </div>
                    <p className="text-[11px] text-navy-400 mt-3">
                      Students under 18: a parent or guardian should be part of the booking and all communication.
                    </p>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h2 className="font-display font-bold text-navy-800 flex items-center gap-2"><CheckCircle2 size={20} className="text-lime2-600" /> Confirm your booking</h2>
                    <dl className="mt-4 space-y-2.5 text-sm">
                      {[
                        ['Tutor', tutor.name],
                        ['Subject', subject],
                        ['Date', new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })],
                        ['Time', time],
                        ['Student', details.student],
                        ['Guardian', details.parent || '—'],
                        ['Email', details.email],
                        ['Phone', details.phone],
                        ['Fee', `₹${tutor.hourlyFee}/hour after demo`],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4 border-b border-navy-50 pb-2.5">
                          <dt className="text-navy-400 font-semibold">{k}</dt>
                          <dd className="font-bold text-navy-800 text-right">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="text-[11px] text-navy-400 mt-4">No payment needed for the demo class. You can decide after the session.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {error && (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-red-600 mt-4">
                <AlertCircle size={14} /> {error}
              </p>
            )}
          </div>

          {/* footer controls */}
          <div className="px-6 pb-6 flex items-center justify-between gap-3">
            <Button variant="outline" onClick={back} disabled={step === 0}>
              <ChevronLeft size={16} /> Back
            </Button>
            {step < 4 ? (
              <Button onClick={next} disabled={!canNext}>
                Continue <ChevronRight size={16} />
              </Button>
            ) : (
              <Button variant="accent" onClick={confirm} loading={saving}>
                Confirm Booking <CheckCircle2 size={17} />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function BookMarked() {
  return <CalendarDays size={20} className="text-electric-500" />;
}
