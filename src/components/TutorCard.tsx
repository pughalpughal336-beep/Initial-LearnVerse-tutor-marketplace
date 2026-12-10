import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, BadgeCheck, MapPin, Wifi, Users } from 'lucide-react';
import Button from './ui/Button';
import type { Tutor } from '@/data/demo';

export default function TutorCard({ tutor, index = 0 }: { tutor: Tutor; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.4) }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-3xl border border-navy-100 shadow-soft hover:shadow-lift transition-shadow duration-300 overflow-hidden flex flex-col"
    >
      <div className="flex gap-4 p-5 pb-3">
        <div className="relative shrink-0">
          <div className="w-20 h-20 rounded-2xl overflow-hidden bg-electric-50 group-hover:scale-105 transition-transform duration-300">
            <img
              src={tutor.photo}
              alt={`${tutor.name} portrait`}
              loading="lazy"
              className="w-full h-full object-cover"
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.src.includes('ui-avatars')) {
                  img.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(tutor.name)}&background=527BFF&color=fff`;
                }
              }}
            />
          </div>
          {tutor.verified && (
            <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-lime2-300 border-2 border-white flex items-center justify-center" title="Verified tutor">
              <BadgeCheck size={14} className="text-navy-800" />
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-bold text-navy-800 leading-tight">{tutor.name}</h3>
            <span className="shrink-0 text-xs font-bold text-navy-700 bg-navy-50 rounded-full px-2.5 py-1">
              ₹{tutor.hourlyFee}/hr
            </span>
          </div>
          <p className="text-xs text-navy-500 mt-0.5 line-clamp-1">{tutor.qualifications}</p>
          <div className="flex items-center gap-1.5 mt-1.5">
            <Star size={14} className="text-orange2-400 fill-orange2-400" />
            <span className="text-sm font-bold text-navy-800">{tutor.rating}</span>
            <span className="text-xs text-navy-400">({tutor.reviewCount} reviews)</span>
          </div>
        </div>
      </div>

      <div className="px-5 flex-1">
        <div className="flex flex-wrap gap-1.5">
          {tutor.subjects.slice(0, 3).map((s) => (
            <span key={s} className="text-[11px] font-semibold bg-electric-50 text-electric-600 rounded-full px-2.5 py-1">
              {s}
            </span>
          ))}
        </div>
        <p className="text-xs text-navy-500 mt-2.5 line-clamp-2 leading-relaxed">{tutor.headline}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs text-navy-500">
          <span className="flex items-center gap-1"><Users size={13} /> {tutor.experience} yrs exp.</span>
          <span className="flex items-center gap-1"><MapPin size={13} /> {tutor.location}</span>
          <span className="flex items-center gap-1">
            <Wifi size={13} /> {tutor.modes.includes('online') && tutor.modes.includes('offline') ? 'Online + Offline' : tutor.modes[0] === 'online' ? 'Online only' : 'Offline only'}
          </span>
        </div>
        <p className="text-[11px] text-navy-400 mt-2">Speaks: {tutor.languages.join(', ')}</p>
      </div>

      <div className="p-5 pt-4 flex gap-2.5">
        <Button to={`/tutors/${tutor.slug}`} variant="dark" size="sm" className="flex-1">
          View Profile
        </Button>
        <Button to={`/tutors/${tutor.slug}/book`} variant="accent" size="sm" className="flex-1">
          Book Demo
        </Button>
      </div>
    </motion.article>
  );
}
