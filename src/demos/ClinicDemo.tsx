import React, { useState } from 'react';
import { CalendarCheck, CheckCircle2, Clock, MapPin, Phone, ShieldCheck, Stethoscope } from 'lucide-react';
import { stockPhotos } from '../config/stockPhotos';

export type ClinicPage = 'home' | 'about' | 'services' | 'contact';

interface ClinicDemoProps {
  activePage: ClinicPage;
  onChangePage: (page: ClinicPage) => void;
}

const SERVICES = [
  {
    name: 'General & Preventive Medicine',
    duration: '30 mins',
    desc: 'Comprehensive physical exams, blood work reviews, and personalised wellness guidance.',
    image: stockPhotos.clinicHero,
  },
  {
    name: 'Dental & Restorative Care',
    duration: '45 mins',
    desc: 'Digital imaging, gentle prophylaxis, cosmetic restoration, and oral hygiene planning.',
    image: stockPhotos.clinicDental,
  },
  {
    name: 'Diagnostic & Lab Screening',
    duration: '40 mins',
    desc: 'On-site diagnostic consultations with clear specialist follow-ups.',
    image: stockPhotos.clinicRoom,
  },
  {
    name: 'Family & Pediatric Care',
    duration: '30 mins',
    desc: 'Dedicated consultations tailored for children, parents, and senior family members.',
    image: stockPhotos.clinicDoctor,
  },
];

export const ClinicDemo: React.FC<ClinicDemoProps> = ({ activePage, onChangePage }) => {
  const [selectedService, setSelectedService] = useState(SERVICES[0].name);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const goToBook = (serviceName?: string) => {
    if (serviceName) setSelectedService(serviceName);
    setSubmitted(false);
    onChangePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F8FAFC] text-slate-900 min-h-screen">
      {/* Clinic Site Navigation */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onChangePage('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-base text-slate-900">Aurelia Clinic</div>
              <div className="text-[11px] text-slate-500">Demo Business · Healthcare</div>
            </div>
          </button>

          <nav aria-label="Clinic Demo Pages" className="flex items-center gap-1.5">
            {(['home', 'about', 'services', 'contact'] as ClinicPage[]).map((pg) => (
              <button
                key={pg}
                type="button"
                onClick={() => {
                  onChangePage(pg);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold capitalize transition-colors ${
                  activePage === pg
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {pg}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => goToBook()}
            className="hidden sm:inline-flex px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
          >
            Book Appointment
          </button>
        </div>
      </div>

      {/* PAGE 1: HOME */}
      {activePage === 'home' && (
        <div className="space-y-14 pb-16">
          <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-semibold text-sky-700">
                Sample Multi-Page Healthcare Demo
              </span>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 leading-tight">
                Trusted Clinical Care Built Around Every Patient.
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Calm, modern medical and dental care led by experienced specialists focused on clear communication and preventive treatment.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => goToBook()}
                  className="px-6 py-3 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold"
                >
                  Book Appointment
                </button>
                <button
                  type="button"
                  onClick={() => onChangePage('services')}
                  className="px-6 py-3 rounded-full bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50"
                >
                  Explore Services
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg aspect-[16/10]">
                <img
                  src={stockPhotos.clinicHero}
                  alt="Modern healthcare clinic interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>

          {/* Featured Medical Services */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-2xl sm:text-3xl">Featured Services</h2>
              <button
                type="button"
                onClick={() => onChangePage('services')}
                className="text-xs sm:text-sm font-semibold text-sky-600 hover:underline"
              >
                View All Services →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SERVICES.map((svc) => (
                <div
                  key={svc.name}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <img src={svc.image} alt={svc.name} className="h-32 w-full object-cover" loading="lazy" />
                    <div className="p-4">
                      <div className="text-[11px] font-semibold text-sky-600">{svc.duration}</div>
                      <h3 className="font-semibold text-sm text-slate-900 mt-1">{svc.name}</h3>
                      <p className="text-xs text-slate-600 mt-1">{svc.desc}</p>
                    </div>
                  </div>
                  <div className="px-4 pb-4">
                    <button
                      type="button"
                      onClick={() => goToBook(svc.name)}
                      className="w-full py-2 rounded-xl bg-sky-50 hover:bg-sky-600 hover:text-white text-sky-700 text-xs font-semibold transition-colors"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Doctor Preview & Why Choose Us */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-6 flex items-center gap-4">
              <img
                src={stockPhotos.clinicDoctor}
                alt="Lead physician portrait"
                className="w-24 h-24 rounded-2xl object-cover shrink-0"
                loading="lazy"
              />
              <div>
                <div className="text-xs font-semibold text-sky-600">Lead Physician</div>
                <h3 className="font-display font-bold text-lg">Dr. Meera Kulkarni, MD</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Preventive &amp; family medicine specialist focused on transparent care.
                </p>
                <button
                  type="button"
                  onClick={() => onChangePage('about')}
                  className="mt-2 text-xs font-semibold text-sky-600 hover:underline"
                >
                  Meet Our Team →
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 mb-1">
                  <ShieldCheck className="w-4 h-4" /> Why Choose Aurelia Clinic
                </div>
                <h3 className="font-display font-bold text-xl">Unhurried Appointments &amp; Clear Care Plans</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Same-week slots, transparent diagnostic explanations, and welcoming clinical rooms.
                </p>
              </div>
              <button
                type="button"
                onClick={() => goToBook()}
                className="px-5 py-3 rounded-full bg-sky-600 hover:bg-sky-500 text-xs font-semibold text-white shrink-0"
              >
                Book Visit
              </button>
            </div>
          </section>
        </div>
      )}

      {/* PAGE 2: ABOUT */}
      {activePage === 'about' && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
                About Aurelia Clinic (Demo)
              </span>
              <h1 className="font-display font-bold text-3xl sm:text-4xl">
                Patient-First Healthcare in a Calm, Modern Environment.
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Our mission is to replace rushed clinic visits with attentive diagnostics, clean facilities, and honest medical guidance for every generation of your family.
              </p>
            </div>
            <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-slate-200 aspect-[16/10]">
              <img
                src={stockPhotos.clinicRoom}
                alt="Clinic consultation room and facilities"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-2xl mb-6">Doctor Profiles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  name: 'Dr. Meera Kulkarni, MD',
                  role: 'Internal & Family Medicine',
                  img: stockPhotos.clinicDoctor,
                  bio: 'Focuses on preventive checkups, chronic wellness planning, and clear patient education.',
                },
                {
                  name: 'Dr. Rohan Deshmukh, MDS',
                  role: 'Restorative & Preventive Dentistry',
                  img: stockPhotos.clinicDental,
                  bio: 'Specialises in gentle digital diagnostics, painless fillings, and long-term dental hygiene.',
                },
              ].map((doc) => (
                <div key={doc.name} className="rounded-3xl bg-white border border-slate-200 p-6 flex flex-col sm:flex-row gap-5">
                  <img
                    src={doc.img}
                    alt={doc.name}
                    className="w-28 h-28 rounded-2xl object-cover shrink-0"
                  />
                  <div>
                    <div className="text-xs font-semibold text-sky-600">{doc.role}</div>
                    <h3 className="font-display font-bold text-lg mt-0.5">{doc.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2">{doc.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PAGE 3: SERVICES */}
      {activePage === 'services' && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
              Medical &amp; Dental Services
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl mt-1">
              Comprehensive Clinical Departments
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((svc) => (
              <div
                key={svc.name}
                className="rounded-3xl bg-white border border-slate-200 overflow-hidden grid grid-cols-1 sm:grid-cols-5"
              >
                <img
                  src={svc.image}
                  alt={svc.name}
                  className="sm:col-span-2 h-48 sm:h-full w-full object-cover"
                />
                <div className="sm:col-span-3 p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-sky-600">{svc.duration}</span>
                    <h2 className="font-display font-bold text-lg mt-1">{svc.name}</h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => goToBook(svc.name)}
                    className="mt-4 self-start px-5 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold"
                  >
                    Book This Service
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
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
              Clinic Location &amp; Hours (Demo)
            </span>
            <h1 className="font-display font-bold text-3xl">Schedule Your Visit</h1>
            <p className="text-sm text-slate-600">
              Submit a sample patient enquiry to preview how clinic appointment intake works.
            </p>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-sky-600 shrink-0" />
                <span>100 Feet Road, Indiranagar (Demo Address)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Monday – Saturday · 9:00 AM – 7:00 PM</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Demo Reception Desk</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 text-sky-600 text-xs font-semibold uppercase mb-2">
              <CalendarCheck className="w-4 h-4" /> Patient Appointment Enquiry
            </div>
            {submitted ? (
              <div className="p-5 rounded-2xl bg-sky-50 border border-sky-200 flex items-center gap-3 text-sm text-sky-900">
                <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0" />
                <span>
                  Demo preview confirmed for <strong>{patientName}</strong> ({selectedService}).
                </span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (patientName.trim()) setSubmitted(true);
                }}
                className="space-y-4"
              >
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Patient full name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  type="tel"
                  required
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="Phone number"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
                />
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  {SERVICES.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold"
                >
                  Request Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
