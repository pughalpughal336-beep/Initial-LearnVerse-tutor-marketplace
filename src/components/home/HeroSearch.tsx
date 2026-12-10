import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Wifi, Globe, ChevronDown } from 'lucide-react';
import Button from '@/components/ui/Button';
import { CITIES } from '@/data/demo';

export default function HeroSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');
  const [mode, setMode] = useState<'any' | 'online' | 'offline'>('any');
  const [focused, setFocused] = useState(false);

  const submit = () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (city) params.set('city', city);
    if (mode !== 'any') params.set('mode', mode);
    navigate(`/find-tutors?${params.toString()}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.6 }}
      className={`w-full max-w-3xl mx-auto rounded-3xl p-4 sm:p-5 transition-all duration-300 ${
        focused ? 'glass shadow-glow scale-[1.01]' : 'glass shadow-lift'
      }`}
    >
      <div className="grid md:grid-cols-[1.3fr_1fr_0.9fr_auto] gap-3">
        <label className="relative block">
          <span className="sr-only">What do you want to learn?</span>
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-electric-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            placeholder="What do you want to learn?"
            className="w-full bg-white/80 rounded-2xl pl-11 pr-4 py-3.5 text-sm font-medium text-navy-800 placeholder:text-navy-400 border-2 border-transparent focus:border-electric-400 transition-colors"
          />
        </label>

        <label className="relative block">
          <span className="sr-only">Enter your location</span>
          <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-orange2-500" />
          <input
            list="lv-cities"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            placeholder="Enter your location"
            className="w-full bg-white/80 rounded-2xl pl-11 pr-4 py-3.5 text-sm font-medium text-navy-800 placeholder:text-navy-400 border-2 border-transparent focus:border-electric-400 transition-colors"
          />
          <datalist id="lv-cities">
            {CITIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </label>

        <label className="relative block">
          <span className="sr-only">Choose online or offline</span>
          <Globe size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-violet2-500" />
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as typeof mode)}
            className="w-full appearance-none bg-white/80 rounded-2xl pl-11 pr-9 py-3.5 text-sm font-medium text-navy-800 border-2 border-transparent focus:border-electric-400 transition-colors cursor-pointer"
          >
            <option value="any">Online or Offline</option>
            <option value="online">Online classes</option>
            <option value="offline">Offline (near me)</option>
          </select>
          <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-navy-400 pointer-events-none" />
        </label>

        <div className="flex items-stretch">
          <Button onClick={submit} variant="accent" className="w-full md:w-auto whitespace-nowrap" size="md">
            <Search size={17} />
            Find My Tutor
          </Button>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-3 px-1 text-[11px] text-navy-500">
        <Wifi size={12} className="text-lime2-600" />
        <span>Popular:</span>
        {['Mathematics', 'Physics', 'JEE', 'Programming'].map((s) => (
          <button
            key={s}
            onClick={() => setQuery(s)}
            className="font-semibold hover:text-electric-600 transition-colors"
          >
            {s}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
