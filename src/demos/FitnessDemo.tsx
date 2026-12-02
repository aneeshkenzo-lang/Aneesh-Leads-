import React, { useState } from 'react';
import { ArrowRight, Check, Dumbbell, Flame, MapPin, User } from 'lucide-react';
import { stockPhotos } from '../config/stockPhotos';

export type FitnessPage = 'home' | 'programmes' | 'about' | 'contact';

interface FitnessDemoProps {
  activePage: FitnessPage;
  onChangePage: (page: FitnessPage) => void;
}

const PROGRAMMES = [
  {
    title: 'Strength Training',
    tag: 'Barbell & Hypertrophy',
    img: stockPhotos.fitnessStrength,
    desc: 'Progressive compound strength cycles with coach form supervision and measurable weekly blocks.',
  },
  {
    title: 'Personal Training',
    tag: '1-on-1 Coaching',
    img: stockPhotos.fitnessTrainer,
    desc: 'Tailored movement assessments, bespoke programming, and private studio coaching sessions.',
  },
  {
    title: 'Weight Management',
    tag: 'Metabolic & Habits',
    img: stockPhotos.fitnessHero,
    desc: 'Sustainable training intensity paired with practical lifestyle and nutrition check-ins.',
  },
  {
    title: 'Group Training',
    tag: 'High-Energy Small Groups',
    img: stockPhotos.fitnessGroup,
    desc: 'Structured 50-minute athletic conditioning sessions capped for personal attention.',
  },
];

export const FitnessDemo: React.FC<FitnessDemoProps> = ({ activePage, onChangePage }) => {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('Strength Training');
  const [joined, setJoined] = useState(false);

  return (
    <div className="bg-[#0B0D12] text-white min-h-screen">
      {/* Fitness Nav */}
      <div className="border-b border-white/10 bg-[#10131B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onChangePage('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-display font-bold text-base">APEX FORM</div>
              <div className="text-[11px] text-slate-400">Demo Business · Fitness Studio</div>
            </div>
          </button>

          <nav aria-label="Fitness Demo Pages" className="flex items-center gap-1.5">
            {(['home', 'programmes', 'about', 'contact'] as FitnessPage[]).map((pg) => (
              <button
                key={pg}
                type="button"
                onClick={() => {
                  onChangePage(pg);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold capitalize transition-colors ${
                  activePage === pg
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {pg}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => onChangePage('contact')}
            className="hidden sm:inline-flex px-4 py-2 rounded-full bg-[#2563EB] text-xs font-semibold text-white"
          >
            Join Trial
          </button>
        </div>
      </div>

      {/* PAGE 1: HOME */}
      {activePage === 'home' && (
        <div className="pb-16 space-y-14">
          <section className="relative">
            <div className="h-[440px] sm:h-[520px] relative overflow-hidden">
              <img
                src={stockPhotos.fitnessHero}
                alt="Gym equipment and training floor"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/65 to-black/30 flex items-center">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full space-y-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2563EB]/25 border border-[#3B82F6]/40 text-xs font-semibold text-[#93C5FD]">
                    <Flame className="w-3.5 h-3.5" /> Demo Multi-Page Fitness Studio
                  </span>
                  <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl max-w-2xl leading-tight">
                    Train With Structure. Build Lasting Strength.
                  </h1>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onChangePage('contact')}
                      className="px-6 py-3.5 rounded-full btn-electric text-sm font-semibold text-white"
                    >
                      Claim Free Trial Session
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangePage('programmes')}
                      className="px-6 py-3.5 rounded-full glass-dark text-sm font-semibold text-white"
                    >
                      View Programmes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display font-bold text-2xl sm:text-3xl mb-6">Core Programmes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROGRAMMES.map((p) => (
                <div
                  key={p.title}
                  onClick={() => onChangePage('programmes')}
                  className="cursor-pointer rounded-3xl glass-dark overflow-hidden border border-white/10 hover:border-[#3B82F6]/50 transition-all"
                >
                  <img src={p.img} alt={p.title} className="h-36 w-full object-cover" loading="lazy" />
                  <div className="p-4">
                    <div className="text-[11px] font-semibold text-[#60A5FA]">{p.tag}</div>
                    <h3 className="font-bold text-base mt-0.5">{p.title}</h3>
                    <p className="text-xs text-slate-300 mt-1">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl glass-dark p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 border border-white/12">
              <img
                src={stockPhotos.fitnessTrainer}
                alt="Lead strength coach"
                className="w-28 h-28 rounded-2xl object-cover shrink-0"
                loading="lazy"
              />
              <div className="flex-1">
                <div className="text-xs font-semibold text-[#60A5FA]">Head Strength Coach</div>
                <h3 className="font-display font-bold text-2xl mt-0.5">Coach Vikram Sethi</h3>
                <p className="text-sm text-slate-300 mt-1">
                  Certified strength &amp; conditioning specialist guiding beginners and athletes through safe, measurable progression.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onChangePage('about')}
                className="px-5 py-3 rounded-full glass-dark-subtle text-xs font-semibold text-white shrink-0"
              >
                About Our Gym →
              </button>
            </div>
          </section>
        </div>
      )}

      {/* PAGE 2: PROGRAMMES */}
      {activePage === 'programmes' && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
              Training Tracks
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl mt-1">
              Programmes Built for Real Progression
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROGRAMMES.map((p) => (
              <div
                key={p.title}
                className="rounded-3xl glass-dark overflow-hidden border border-white/12 grid grid-cols-1 sm:grid-cols-5"
              >
                <img src={p.img} alt={p.title} className="sm:col-span-2 h-48 sm:h-full w-full object-cover" />
                <div className="sm:col-span-3 p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-[#60A5FA]">{p.tag}</span>
                    <h2 className="font-display font-bold text-xl mt-1">{p.title}</h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-2">{p.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setGoal(p.title);
                      onChangePage('contact');
                    }}
                    className="mt-4 self-start px-5 py-2.5 rounded-full btn-electric text-xs font-semibold text-white"
                  >
                    Start {p.title}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PAGE 3: ABOUT */}
      {activePage === 'about' && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                Training Philosophy &amp; Facilities
              </span>
              <h1 className="font-display font-bold text-3xl sm:text-4xl">
                Purpose-Built Coaching Over Crowded Floor Chaos.
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Apex Form Studio combines calibrated free-weight rigs, open turf conditioning lanes, and attentive small-group coaching so members stay consistent year-round.
              </p>
              <ul className="space-y-2 text-sm text-slate-200">
                {[
                  'Olympic lifting platforms & calibrated plates',
                  'Dedicated mobility & recovery turf zone',
                  'Capped batch sizes for real coaching cues',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#60A5FA]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-white/15 aspect-[16/10]">
              <img
                src={stockPhotos.fitnessGroup}
                alt="Gym facility training floor"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { name: 'Coach Vikram Sethi', role: 'Strength & Hypertrophy', img: stockPhotos.fitnessTrainer },
              { name: 'Coach Rhea Menon', role: 'Athletic Conditioning & Mobility', img: stockPhotos.fitnessStrength },
            ].map((t) => (
              <div key={t.name} className="rounded-3xl glass-dark p-6 flex items-center gap-4 border border-white/12">
                <img src={t.img} alt={t.name} className="w-24 h-24 rounded-2xl object-cover shrink-0" />
                <div>
                  <div className="text-xs text-[#60A5FA] font-semibold">{t.role}</div>
                  <div className="font-display font-bold text-lg flex items-center gap-2 mt-0.5">
                    <User className="w-4 h-4 text-slate-400" /> {t.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PAGE 4: CONTACT */}
      {activePage === 'contact' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
              Join Apex Form (Demo)
            </span>
            <h1 className="font-display font-bold text-3xl">Book Your Trial Pass</h1>
            <p className="text-sm text-slate-300">
              Experience a guided session and facility walkthrough before choosing a membership plan.
            </p>
            <div className="rounded-2xl glass-dark p-5 text-xs sm:text-sm text-slate-200 space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#60A5FA]" /> Koramangala 4th Block (Demo Location)
              </div>
              <div>Open Mon–Sun · 5:30 AM – 10:00 PM</div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl glass-dark p-6 sm:p-8 border border-white/15">
            {joined ? (
              <div className="p-5 rounded-2xl bg-[#2563EB]/20 border border-[#3B82F6]/45 text-sm text-white">
                Demo trial booking confirmed for <strong>{name}</strong> ({goal}).
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (name.trim()) setJoined(true);
                }}
                className="space-y-4"
              >
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl bg-[#0B0D12] border border-white/15 text-sm text-white"
                />
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B0D12] border border-white/15 text-sm text-white"
                >
                  {PROGRAMMES.map((p) => (
                    <option key={p.title} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full btn-electric text-sm font-semibold text-white"
                >
                  <span>Join Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
