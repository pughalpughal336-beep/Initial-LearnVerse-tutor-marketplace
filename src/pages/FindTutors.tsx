import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, RotateCcw, ChevronDown } from 'lucide-react';
import TutorCard from '@/components/TutorCard';
import Character from '@/components/Character';
import Button from '@/components/ui/Button';
import { TUTORS, SUBJECTS, CITIES, LANGUAGES, ALL_CLASSES, ALL_BOARDS, ALL_EXAMS } from '@/data/demo';

type Mode = 'any' | 'online' | 'offline';
type SortKey = 'recommended' | 'rating' | 'experience' | 'price-asc' | 'price-desc';

interface Filters {
  q: string;
  subject: string;
  city: string;
  mode: Mode;
  classes: string[];
  boards: string[];
  exams: string[];
  languages: string[];
  minExp: number;
  maxFee: number;
  minRating: number;
  verifiedOnly: boolean;
  availability: string;
  sort: SortKey;
}

const DEFAULTS: Filters = {
  q: '',
  subject: '',
  city: '',
  mode: 'any',
  classes: [],
  boards: [],
  exams: [],
  languages: [],
  minExp: 0,
  maxFee: 1200,
  minRating: 0,
  verifiedOnly: false,
  availability: '',
  sort: 'recommended',
};

const MAX_FEE = 1200;

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`text-xs font-semibold rounded-full px-3 py-1.5 border-2 transition-all ${
        active
          ? 'bg-electric-500 border-electric-500 text-white'
          : 'bg-white border-navy-100 text-navy-600 hover:border-electric-300'
      }`}
    >
      {children}
    </button>
  );
}

function FilterGroup({ label, children, defaultOpen = true }: { label: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-navy-100 pb-4 last:border-0">
      <button className="w-full flex items-center justify-between py-2" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="font-display font-bold text-sm text-navy-800">{label}</span>
        <ChevronDown size={16} className={`transition-transform text-navy-400 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="pt-1">{children}</div>}
    </div>
  );
}

export default function FindTutors() {
  const [params, setParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [visible, setVisible] = useState(6);

  const [filters, setFilters] = useState<Filters>({
    ...DEFAULTS,
    q: params.get('q') ?? '',
    subject: params.get('subject') ?? '',
    city: params.get('city') ?? '',
    mode: (params.get('mode') as Mode) ?? 'any',
    classes: params.get('goal') ? [params.get('goal')!] : [],
  });

  const set = <K extends keyof Filters>(key: K, value: Filters[K]) => setFilters((f) => ({ ...f, [key]: value }));
  const toggleArray = (key: 'classes' | 'boards' | 'exams' | 'languages', value: string) =>
    setFilters((f) => ({
      ...f,
      [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value],
    }));

  useEffect(() => {
    const p = new URLSearchParams();
    if (filters.q) p.set('q', filters.q);
    if (filters.subject) p.set('subject', filters.subject);
    if (filters.city) p.set('city', filters.city);
    if (filters.mode !== 'any') p.set('mode', filters.mode);
    if (filters.classes.length === 1) p.set('goal', filters.classes[0]);
    setParams(p, { replace: true });
  }, [filters, setParams]);

  const subjectName = useMemo(
    () => SUBJECTS.find((s) => s.id === filters.subject)?.name ?? '',
    [filters.subject]
  );

  const results = useMemo(() => {
    let list = TUTORS.filter((t) => {
      if (filters.q) {
        const hay = `${t.name} ${t.subjects.join(' ')} ${t.headline} ${t.qualifications}`.toLowerCase();
        if (!hay.includes(filters.q.toLowerCase())) return false;
      }
      if (subjectName && !t.subjects.includes(subjectName)) return false;
      if (filters.city && t.location !== filters.city) return false;
      if (filters.mode !== 'any' && !t.modes.includes(filters.mode)) return false;
      if (filters.classes.length && !filters.classes.some((c) => t.classes.includes(c))) return false;
      if (filters.boards.length && !filters.boards.some((b) => t.boards.includes(b))) return false;
      if (filters.exams.length && !filters.exams.some((e) => t.exams.includes(e))) return false;
      if (filters.languages.length && !filters.languages.some((l) => t.languages.includes(l))) return false;
      if (t.experience < filters.minExp) return false;
      if (t.hourlyFee > filters.maxFee) return false;
      if (t.rating < filters.minRating) return false;
      if (filters.verifiedOnly && !t.verified) return false;
      if (filters.availability && !t.availability.some((a) => a.toLowerCase().includes(filters.availability.toLowerCase()))) return false;
      return true;
    });
    switch (filters.sort) {
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break;
      case 'experience': list = [...list].sort((a, b) => b.experience - a.experience); break;
      case 'price-asc': list = [...list].sort((a, b) => a.hourlyFee - b.hourlyFee); break;
      case 'price-desc': list = [...list].sort((a, b) => b.hourlyFee - a.hourlyFee); break;
      default: list = [...list].sort((a, b) => b.rating * Math.log(b.reviewCount + 1) - a.rating * Math.log(a.reviewCount + 1));
    }
    return list;
  }, [filters, subjectName]);

  const clearAll = () => setFilters({ ...DEFAULTS });
  const activeCount =
    (filters.subject ? 1 : 0) + (filters.city ? 1 : 0) + (filters.mode !== 'any' ? 1 : 0) +
    filters.classes.length + filters.boards.length + filters.exams.length + filters.languages.length +
    (filters.minExp > 0 ? 1 : 0) + (filters.maxFee < MAX_FEE ? 1 : 0) + (filters.minRating > 0 ? 1 : 0) +
    (filters.verifiedOnly ? 1 : 0) + (filters.availability ? 1 : 0);

  const FilterPanel = (
    <div className="space-y-1">
      <FilterGroup label="Subject">
        <select
          value={filters.subject}
          onChange={(e) => set('subject', e.target.value)}
          className="w-full rounded-xl border-2 border-navy-100 bg-white px-3 py-2.5 text-sm font-medium focus:border-electric-400"
        >
          <option value="">All subjects</option>
          {SUBJECTS.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </FilterGroup>
      <FilterGroup label="Location">
        <select
          value={filters.city}
          onChange={(e) => set('city', e.target.value)}
          className="w-full rounded-xl border-2 border-navy-100 bg-white px-3 py-2.5 text-sm font-medium focus:border-electric-400"
        >
          <option value="">Anywhere</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </FilterGroup>
      <FilterGroup label="Mode">
        <div className="flex gap-2">
          {([['any', 'Any'], ['online', 'Online'], ['offline', 'Offline']] as const).map(([v, label]) => (
            <Chip key={v} active={filters.mode === v} onClick={() => set('mode', v)}>{label}</Chip>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup label="Class">
        <div className="flex flex-wrap gap-2">
          {ALL_CLASSES.map((c) => (
            <Chip key={c} active={filters.classes.includes(c)} onClick={() => toggleArray('classes', c)}>{c}</Chip>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup label="Board">
        <div className="flex flex-wrap gap-2">
          {ALL_BOARDS.map((b) => (
            <Chip key={b} active={filters.boards.includes(b)} onClick={() => toggleArray('boards', b)}>{b}</Chip>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup label="Exam Preparation">
        <div className="flex flex-wrap gap-2">
          {ALL_EXAMS.map((e) => (
            <Chip key={e} active={filters.exams.includes(e)} onClick={() => toggleArray('exams', e)}>{e}</Chip>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup label="Language" defaultOpen={false}>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((l) => (
            <Chip key={l} active={filters.languages.includes(l)} onClick={() => toggleArray('languages', l)}>{l}</Chip>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup label={`Minimum Experience: ${filters.minExp} yrs`}>
        <input
          type="range" min={0} max={15} step={1} value={filters.minExp}
          onChange={(e) => set('minExp', Number(e.target.value))}
          className="w-full accent-electric-500"
        />
      </FilterGroup>
      <FilterGroup label={`Max Fee: ₹${filters.maxFee}/hr`}>
        <input
          type="range" min={300} max={MAX_FEE} step={50} value={filters.maxFee}
          onChange={(e) => set('maxFee', Number(e.target.value))}
          className="w-full accent-electric-500"
        />
      </FilterGroup>
      <FilterGroup label="Minimum Rating">
        <div className="flex gap-2">
          {[0, 4, 4.5, 4.8].map((r) => (
            <Chip key={r} active={filters.minRating === r} onClick={() => set('minRating', r)}>
              {r === 0 ? 'Any' : `${r}+`}
            </Chip>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup label="Availability contains">
        <input
          value={filters.availability}
          onChange={(e) => set('availability', e.target.value)}
          placeholder="e.g. Sat, Sun, Mon"
          className="w-full rounded-xl border-2 border-navy-100 bg-white px-3 py-2.5 text-sm focus:border-electric-400"
        />
      </FilterGroup>
      <FilterGroup label="Verified tutors only">
        <label className="flex items-center gap-2.5 text-sm font-medium text-navy-600 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.verifiedOnly}
            onChange={(e) => set('verifiedOnly', e.target.checked)}
            className="w-4 h-4 accent-electric-500"
          />
          Show verified educators only
        </label>
      </FilterGroup>
    </div>
  );

  return (
    <div className="bg-navy-50 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* heading + search */}
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="font-display text-3xl md:text-4xl font-extrabold text-navy-800">
            Find the Right Tutor for Your Learning Goals
          </h1>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <input
              value={filters.q}
              onChange={(e) => set('q', e.target.value)}
              placeholder="Search subject, tutor name or keyword…"
              className="flex-1 rounded-2xl border-2 border-navy-100 bg-white px-4 py-3 text-sm font-medium focus:border-electric-400 shadow-soft"
            />
            <select
              value={filters.subject}
              onChange={(e) => set('subject', e.target.value)}
              className="rounded-2xl border-2 border-navy-100 bg-white px-4 py-3 text-sm font-medium focus:border-electric-400 shadow-soft"
            >
              <option value="">All subjects</option>
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <select
              value={filters.mode}
              onChange={(e) => set('mode', e.target.value as Mode)}
              className="rounded-2xl border-2 border-navy-100 bg-white px-4 py-3 text-sm font-medium focus:border-electric-400 shadow-soft"
            >
              <option value="any">Online or Offline</option>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
            </select>
          </div>
        </div>

        {/* toolbar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-navy-500">
            <span className="font-bold text-navy-800">{results.length}</span> tutor{results.length !== 1 ? 's' : ''} found
            {activeCount > 0 && <span className="ml-2 text-xs font-semibold text-electric-600">({activeCount} filters active)</span>}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 rounded-full bg-navy-800 text-white text-sm font-bold px-4 py-2.5"
            >
              <SlidersHorizontal size={16} /> Filters {activeCount > 0 && `(${activeCount})`}
            </button>
            <label className="flex items-center gap-2 text-sm">
              <span className="text-navy-500 font-medium hidden sm:inline">Sort:</span>
              <select
                value={filters.sort}
                onChange={(e) => set('sort', e.target.value as SortKey)}
                className="rounded-xl border-2 border-navy-100 bg-white px-3 py-2 text-sm font-semibold focus:border-electric-400"
              >
                <option value="recommended">Recommended</option>
                <option value="rating">Highest Rated</option>
                <option value="experience">Most Experienced</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
            {activeCount > 0 && (
              <button onClick={clearAll} className="inline-flex items-center gap-1.5 text-sm font-bold text-orange2-600 hover:text-orange2-700">
                <RotateCcw size={14} /> Clear
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 grid lg:grid-cols-[280px_1fr] gap-6 items-start">
          {/* desktop sidebar */}
          <aside className="hidden lg:block sticky top-24 bg-white rounded-3xl border border-navy-100 shadow-soft p-5">
            <h2 className="font-display font-extrabold text-navy-800 mb-3 flex items-center gap-2">
              <SlidersHorizontal size={18} /> Filters
            </h2>
            {FilterPanel}
          </aside>

          {/* results */}
          <div>
            {results.length === 0 ? (
              <div className="bg-white rounded-3xl border border-navy-100 shadow-soft p-10 text-center">
                <div className="w-40 mx-auto">
                  <Character name="byte" state="think" />
                </div>
                <h3 className="font-display font-bold text-xl text-navy-800 mt-4">Hmm, no tutors match that search!</h3>
                <p className="text-sm text-navy-500 mt-2 max-w-sm mx-auto">
                  Byte could not find anyone with those filters. Try widening your budget, clearing a filter or searching a
                  different subject.
                </p>
                <div className="mt-6">
                  <Button variant="dark" onClick={clearAll}>Clear All Filters</Button>
                </div>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {results.slice(0, visible).map((t, i) => (
                    <TutorCard key={t.id} tutor={t} index={i} />
                  ))}
                </div>
                {visible < results.length && (
                  <div className="text-center mt-8">
                    <Button variant="outline" size="lg" onClick={() => setVisible((v) => v + 6)}>
                      Load More ({results.length - visible} remaining)
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-navy-900/50 z-50 lg:hidden"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white z-50 overflow-y-auto p-5 lg:hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-extrabold text-navy-800">Filters</h2>
                <button onClick={() => setDrawerOpen(false)} aria-label="Close filters" className="p-2 rounded-xl bg-navy-50">
                  <X size={20} />
                </button>
              </div>
              {FilterPanel}
              <div className="mt-5 flex gap-3">
                <Button variant="outline" onClick={clearAll} className="flex-1">Clear</Button>
                <Button onClick={() => setDrawerOpen(false)} className="flex-1">Show {results.length} Results</Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
