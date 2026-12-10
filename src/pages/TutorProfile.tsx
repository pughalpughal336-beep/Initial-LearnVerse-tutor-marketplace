import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import {
  Star, BadgeCheck, MapPin, Wifi, Globe, Clock, GraduationCap,
  BookOpen, Send, CalendarCheck, ChevronLeft, CheckCircle2, AlertCircle,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Character from '@/components/Character';
import { TUTORS } from '@/data/demo';

export default function TutorProfile() {
  const { slug } = useParams<{ slug: string }>();
  const tutor = TUTORS.find((t) => t.slug === slug);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  if (!tutor) return <Navigate to="/find-tutors" replace />;

  const sendEnquiry = async () => {
    setError('');
    if (!form.name.trim() || !form.email.trim() || !form.subject || !form.message.trim()) {
      setError('Please fill your name, email, subject and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setSending(true);
    const { error: dbError } = await supabase.from('enquiries').insert({
      tutor_name: tutor.name,
      subject: form.subject,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      message: form.message.trim(),
    });
    setSending(false);
    if (dbError) {
      setError('Could not send your enquiry right now. Please try again.');
      return;
    }
    setSent(true);
  };

  return (
    <div className="bg-navy-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Link to="/find-tutors" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-500 hover:text-electric-600 transition-colors">
          <ChevronLeft size={16} /> Back to all tutors
        </Link>

        <div className="grid lg:grid-cols-[1fr_360px] gap-6 mt-4 items-start">
          {/* main column */}
          <div className="space-y-6">
            {/* header card */}
            <div className="bg-white rounded-3xl border border-navy-100 shadow-soft overflow-hidden">
              <div className="h-28 bg-gradient-to-r from-electric-500 via-violet2-500 to-orange2-400" />
              <div className="p-6 pt-0">
                <div className="flex flex-col sm:flex-row gap-5 -mt-12">
                  <div className="relative shrink-0">
                    <img
                      src={tutor.photo}
                      alt={`${tutor.name} portrait`}
                      className="w-28 h-28 rounded-3xl object-cover border-4 border-white shadow-card bg-electric-50"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (!img.src.includes('ui-avatars')) {
                          img.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(tutor.name)}&background=527BFF&color=fff`;
                        }
                      }}
                    />
                    {tutor.verified && (
                      <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-lime2-300 border-4 border-white flex items-center justify-center" title="Verified tutor">
                        <BadgeCheck size={16} className="text-navy-800" />
                      </span>
                    )}
                  </div>
                  <div className="flex-1 sm:pt-14">
                    <h1 className="font-display text-2xl font-extrabold text-navy-800 flex items-center gap-2">
                      {tutor.name}
                      {tutor.verified && (
                        <span className="text-[10px] font-bold uppercase tracking-wide bg-lime2-100 text-lime2-600 rounded-full px-2.5 py-1">
                          Verified
                        </span>
                      )}
                    </h1>
                    <p className="text-sm text-navy-500 mt-0.5">{tutor.qualifications}</p>
                    <p className="text-sm text-navy-700 mt-2 font-medium">{tutor.headline}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                  {[
                    { icon: Star, label: 'Rating', value: `${tutor.rating} (${tutor.reviewCount})` },
                    { icon: GraduationCap, label: 'Experience', value: `${tutor.experience} years` },
                    { icon: MapPin, label: 'Location', value: tutor.location },
                    { icon: Globe, label: 'Languages', value: tutor.languages.join(', ') },
                  ].map((s) => (
                    <div key={s.label} className="rounded-2xl bg-navy-50 p-3.5">
                      <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-navy-400">
                        <s.icon size={13} /> {s.label}
                      </span>
                      <p className="text-sm font-bold text-navy-800 mt-1">{s.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* about */}
            <div className="bg-white rounded-3xl border border-navy-100 shadow-soft p-6">
              <h2 className="font-display font-bold text-lg text-navy-800 flex items-center gap-2">
                <BookOpen size={20} className="text-electric-500" /> About {tutor.name.split(' ')[0]}
              </h2>
              <p className="mt-3 text-sm text-navy-600 leading-relaxed">{tutor.about}</p>
              <h3 className="mt-6 font-display font-bold text-navy-800 text-sm uppercase tracking-wide">Teaching Methodology</h3>
              <p className="mt-2 text-sm text-navy-600 leading-relaxed">{tutor.methodology}</p>

              <div className="grid sm:grid-cols-3 gap-4 mt-6">
                <div>
                  <h4 className="text-xs font-bold uppercase text-navy-400">Subjects</h4>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {tutor.subjects.map((s) => (
                      <span key={s} className="text-xs font-semibold bg-electric-50 text-electric-600 rounded-full px-2.5 py-1">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-navy-400">Classes & Boards</h4>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {[...tutor.classes, ...tutor.boards].map((s) => (
                      <span key={s} className="text-xs font-semibold bg-violet2-50 text-violet2-600 rounded-full px-2.5 py-1">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-navy-400">Exam Prep</h4>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {tutor.exams.length ? tutor.exams.map((s) => (
                      <span key={s} className="text-xs font-semibold bg-orange2-50 text-orange2-600 rounded-full px-2.5 py-1">{s}</span>
                    )) : <span className="text-xs text-navy-400">Not exam-focused</span>}
                  </div>
                </div>
              </div>
            </div>

            {/* availability */}
            <div className="bg-white rounded-3xl border border-navy-100 shadow-soft p-6">
              <h2 className="font-display font-bold text-lg text-navy-800 flex items-center gap-2">
                <Clock size={20} className="text-electric-500" /> Available Time Slots
              </h2>
              <div className="flex flex-wrap gap-2 mt-4">
                {tutor.availability.map((slot) => (
                  <span key={slot} className="text-sm font-semibold bg-navy-50 border border-navy-100 text-navy-700 rounded-xl px-4 py-2">
                    {slot}
                  </span>
                ))}
              </div>
              <p className="text-xs text-navy-400 mt-3">Slots shown are sample availability for this demo profile.</p>
            </div>

            {/* reviews */}
            <div className="bg-white rounded-3xl border border-navy-100 shadow-soft p-6">
              <h2 className="font-display font-bold text-lg text-navy-800 flex items-center gap-2">
                <Star size={20} className="text-orange2-400 fill-orange2-400" /> Student Reviews
              </h2>
              <div className="mt-4 space-y-4">
                {tutor.reviews.map((r) => (
                  <div key={r.name} className="rounded-2xl bg-navy-50 p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-navy-800 text-sm">{r.name} <span className="font-medium text-navy-400">· {r.class}</span></p>
                      <span className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={13} className={i < r.rating ? 'text-orange2-400 fill-orange2-400' : 'text-navy-200'} />
                        ))}
                      </span>
                    </div>
                    <p className="text-sm text-navy-600 mt-1.5">{r.text}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-navy-400 mt-4">Demo reviews shown for illustration — not verified customer reviews.</p>
            </div>
          </div>

          {/* booking sidebar */}
          <aside className="lg:sticky lg:top-24 space-y-4">
            <div className="bg-white rounded-3xl border border-navy-100 shadow-card p-6">
              <p className="text-center">
                <span className="font-display text-4xl font-extrabold text-navy-800">₹{tutor.hourlyFee}</span>
                <span className="text-navy-400 text-sm"> /hour</span>
              </p>
              <p className="text-center text-xs text-navy-400 mt-1">
                {tutor.modes.includes('online') && tutor.modes.includes('offline')
                  ? 'Online and Offline classes available'
                  : tutor.modes[0] === 'online'
                  ? 'Online classes only'
                  : 'Offline classes only'}
              </p>
              <div className="mt-5 space-y-3">
                <Button to={`/tutors/${tutor.slug}/book`} size="lg" full>
                  <CalendarCheck size={18} /> Book a Demo
                </Button>
                <Button variant="outline" size="lg" full onClick={() => { setEnquiryOpen((v) => !v); setSent(false); }}>
                  <Send size={16} /> Send Enquiry
                </Button>
              </div>
              <ul className="mt-5 space-y-2 text-xs text-navy-500">
                <li className="flex items-center gap-2"><Wifi size={14} className="text-lime2-600" /> Response within 24 hours</li>
                <li className="flex items-center gap-2"><BadgeCheck size={14} className="text-electric-500" /> {tutor.verified ? 'Identity and qualifications verified' : 'Verification in progress'}</li>
                <li className="flex items-center gap-2"><MapPin size={14} className="text-orange2-500" /> Teaches in {tutor.location}</li>
              </ul>
            </div>

            {/* enquiry form */}
            {enquiryOpen && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl border border-navy-100 shadow-card p-6"
              >
                {sent ? (
                  <div className="text-center py-6">
                    <div className="w-28 mx-auto"><Character name="byte" state="celebrate" /></div>
                    <h3 className="font-display font-bold text-navy-800 mt-3">Enquiry sent!</h3>
                    <p className="text-sm text-navy-500 mt-1">{tutor.name.split(' ')[0]} will reply through the platform.</p>
                  </div>
                ) : (
                  <>
                    <h3 className="font-display font-bold text-navy-800">Send an Enquiry</h3>
                    <div className="mt-4 space-y-3">
                      <input placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border-2 border-navy-100 px-3.5 py-2.5 text-sm focus:border-electric-400" />
                      <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border-2 border-navy-100 px-3.5 py-2.5 text-sm focus:border-electric-400" />
                      <input placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border-2 border-navy-100 px-3.5 py-2.5 text-sm focus:border-electric-400" />
                      <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full rounded-xl border-2 border-navy-100 px-3.5 py-2.5 text-sm focus:border-electric-400 bg-white">
                        <option value="">Choose a subject</option>
                        {tutor.subjects.map((s) => <option key={s}>{s}</option>)}
                      </select>
                      <textarea placeholder="What do you want to learn?" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full rounded-xl border-2 border-navy-100 px-3.5 py-2.5 text-sm focus:border-electric-400" />
                      {error && (
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-red-600">
                          <AlertCircle size={14} /> {error}
                        </p>
                      )}
                      <Button onClick={sendEnquiry} loading={sending} full>
                        <Send size={15} /> Send Enquiry
                      </Button>
                      <p className="text-[11px] text-navy-400 flex items-center gap-1">
                        <CheckCircle2 size={12} className="text-lime2-600" /> Your contact details stay private. For students under 18, a parent or guardian should be part of all communication.
                      </p>
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
