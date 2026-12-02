import React, { useState } from 'react';
import { ArrowRight, Briefcase, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { stockPhotos } from '../config/stockPhotos';

export type BusinessPage = 'home' | 'about' | 'services' | 'contact';

interface BusinessDemoProps {
  activePage: BusinessPage;
  onChangePage: (page: BusinessPage) => void;
}

const ADVISORY_SERVICES = [
  {
    title: 'Financial Planning & Structuring',
    desc: 'Cashflow modeling, capital planning, and clear unit-economics frameworks.',
    benefit: 'Executive clarity before expansion commitments.',
    img: stockPhotos.bizHero,
  },
  {
    title: 'Operations & Process Systems',
    desc: 'Cross-team workflow mapping, delivery SOPs, and accountability cadences.',
    benefit: 'Predictable execution across departments.',
    img: stockPhotos.bizMeeting,
  },
  {
    title: 'Commercial Positioning',
    desc: 'B2B offer architecture, executive decks, and client-facing messaging clarity.',
    benefit: 'Stronger market differentiation in enterprise pitches.',
    img: stockPhotos.heroWorkspace,
  },
];

export const BusinessDemo: React.FC<BusinessDemoProps> = ({ activePage, onChangePage }) => {
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState(ADVISORY_SERVICES[0].title);
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-[#F4F6FA] text-slate-900 min-h-screen">
      {/* Corporate Nav */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onChangePage('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0A0B0F] text-white flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <div className="font-display font-bold text-base">Northbridge Advisory</div>
              <div className="text-[11px] text-slate-500">Demo Business · Consultancy</div>
            </div>
          </button>

          <nav aria-label="Business Demo Pages" className="flex items-center gap-1.5">
            {(['home', 'about', 'services', 'contact'] as BusinessPage[]).map((pg) => (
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
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {pg}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => onChangePage('contact')}
            className="hidden sm:inline-flex px-4 py-2 rounded-full bg-[#0A0B0F] text-white text-xs font-semibold"
          >
            Schedule Call
          </button>
        </div>
      </div>

      {/* PAGE 1: HOME */}
      {activePage === 'home' && (
        <div className="pb-16 space-y-14">
          <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#2563EB]">
                Demo Corporate Consultancy
              </span>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 leading-tight">
                Clear Strategy for Growing Businesses.
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We partner with leadership teams to structure operations, refine financial decisions, and sharpen commercial execution.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onChangePage('contact')}
                  className="px-6 py-3 rounded-full bg-[#2563EB] text-white text-sm font-semibold"
                >
                  Request Consultation
                </button>
                <button
                  type="button"
                  onClick={() => onChangePage('services')}
                  className="px-6 py-3 rounded-full bg-white border border-slate-300 text-slate-800 text-sm font-semibold"
                >
                  Explore Services
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-slate-200 shadow-lg aspect-[16/10]">
              <img
                src={stockPhotos.bizHero}
                alt="Modern corporate advisory office"
                className="w-full h-full object-cover"
              />
            </div>
          </section>

          <section className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {ADVISORY_SERVICES.map((svc) => (
              <div key={svc.title} className="rounded-3xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <h2 className="font-display font-bold text-lg text-slate-900">{svc.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2">{svc.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-[#2563EB]">
                  {svc.benefit}
                </div>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* PAGE 2: ABOUT */}
      {activePage === 'about' && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Story, Mission &amp; Team
              </span>
              <h1 className="font-display font-bold text-3xl sm:text-4xl">
                Built on Practical Execution Over Slide Decks.
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Northbridge Advisory works directly alongside founders and department heads to simplify strategy into clear quarterly operating priorities.
              </p>
            </div>
            <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-slate-200 aspect-[16/10]">
              <img src={stockPhotos.bizTeam} alt="Consultancy team workshop" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { name: 'Siddharth Rao', role: 'Managing Partner · Strategy', img: stockPhotos.bizMeeting },
              { name: 'Neha Kapoor', role: 'Principal · Operations Systems', img: stockPhotos.bizTeam },
            ].map((member) => (
              <div key={member.name} className="rounded-3xl bg-white border border-slate-200 p-6 flex items-center gap-4">
                <img src={member.img} alt={member.name} className="w-20 h-20 rounded-2xl object-cover shrink-0" />
                <div>
                  <div className="text-xs font-semibold text-[#2563EB]">{member.role}</div>
                  <div className="font-display font-bold text-lg">{member.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PAGE 3: SERVICES */}
      {activePage === 'services' && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Advisory Capabilities
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl mt-1">
              Services &amp; Business Outcomes
            </h1>
          </div>

          <div className="space-y-5">
            {ADVISORY_SERVICES.map((svc) => (
              <div
                key={svc.title}
                className="rounded-3xl bg-white border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12"
              >
                <img src={svc.img} alt={svc.title} className="md:col-span-4 h-48 md:h-full w-full object-cover" />
                <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display font-bold text-xl">{svc.title}</h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{svc.desc}</p>
                    <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{svc.benefit}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setTopic(svc.title);
                      onChangePage('contact');
                    }}
                    className="mt-5 self-start px-5 py-2.5 rounded-full bg-[#2563EB] text-white text-xs font-semibold"
                  >
                    Discuss {svc.title}
                  </button>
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
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Advisory Desk (Demo)
            </span>
            <h1 className="font-display font-bold text-3xl">Schedule a Consultation</h1>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#2563EB]" /> BKC Financial District (Demo)
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#2563EB]" /> advisory@northbridge.demo
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8">
            {sent ? (
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-sm text-blue-900">
                Demo consultation request logged for <strong>{company}</strong> ({topic}).
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (company.trim()) setSent(true);
                }}
                className="space-y-4"
              >
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
                />
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  {ADVISORY_SERVICES.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#2563EB] text-white text-sm font-semibold"
                >
                  <span>Request Call</span>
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
