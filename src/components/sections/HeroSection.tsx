import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BarChart2,
  Dumbbell,
  Layers,
  MousePointerClick,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';
import { stockPhotos } from '../../config/stockPhotos';
import { HeroSpatialCanvas } from '../3d/HeroSpatialCanvas';

interface HeroSectionProps {
  onClaimWebsite: () => void;
  onExploreWork: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onClaimWebsite,
  onExploreWork,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const floatY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: ny * -6, y: nx * 8 });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[92vh] flex items-center pt-24 sm:pt-28 pb-16 sm:pb-24 bg-[#08090D] text-white overflow-hidden"
    >
      {/* Subtle Environmental Digital Workspace Photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
      >
        <img
          src={stockPhotos.heroWorkspace}
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090D] via-[#08090D]/60 to-[#08090D]" />
      </div>

      {/* Real Three.js / React Three Fiber 3D Backdrop */}
      <HeroSpatialCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT: Offer Messaging & CTAs */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-dark-subtle text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
                {agencyConfig.brand}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2563EB]/20 border border-[#3B82F6]/40 text-[11px] font-bold tracking-[0.12em] text-white">
                {agencyConfig.hero.limitedLabel}
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="font-display font-bold text-3xl sm:text-5xl xl:text-[3.3rem] leading-[1.06] tracking-[-0.025em] text-white"
            >
              {agencyConfig.hero.headline}
            </motion.h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed">
              {agencyConfig.hero.supporting}
            </p>

            {/* Prominent ₹5,999 Offer Card */}
            <div className="rounded-3xl glass-dark p-5 sm:p-6 border border-white/15">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3.5 mb-3.5 border-b border-white/10">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#60A5FA]">
                    {agencyConfig.hero.packageLabel}
                  </div>
                  <div className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight mt-0.5">
                    {agencyConfig.hero.price}
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#2563EB]/20 border border-[#3B82F6]/40 text-[11px] font-semibold text-[#93C5FD]">
                  3-Day Delivery
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    {agencyConfig.hero.anatomyLine}
                  </div>
                  <div className="text-xs text-[#93C5FD] font-medium">
                    {agencyConfig.hero.anatomyValue}
                  </div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={onClaimWebsite}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-semibold text-white btn-electric min-h-[48px]"
              >
                <span>{agencyConfig.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreWork}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-medium text-white glass-dark-subtle hover:bg-white/10 transition-colors min-h-[48px]"
              >
                <span>{agencyConfig.hero.secondaryCta}</span>
              </button>
            </div>
          </div>

          {/* RIGHT (Desktop) / LAYERED COMPOSITION (Mobile): Floating 3D Browser Windows */}
          <div className="lg:col-span-7">
            {/* Desktop 3D Layered Perspective Stage */}
            <motion.div
              style={{ y: floatY, perspective: '1400px' }}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              className="hidden lg:block relative h-[520px] w-full"
            >
              <motion.div
                animate={{ rotateX: tilt.x, rotateY: tilt.y }}
                transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full h-full"
              >
                {/* Subtle Connecting Vector Lines */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 640 500"
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
                  fill="none"
                >
                  <path
                    d="M140 130 L320 230 L510 125"
                    stroke="#60A5FA"
                    strokeDasharray="5 5"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M320 230 L470 385"
                    stroke="#94A3B8"
                    strokeDasharray="4 4"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Back-Left Window: Clinic Website Preview */}
                <div
                  style={{ transform: 'translateZ(20px)' }}
                  className="absolute left-0 top-2 w-[265px] rounded-2xl glass-dark p-3 border border-white/15 shadow-2xl"
                >
                  <div className="flex items-center justify-between text-[10px] text-slate-300 mb-2">
                    <span className="inline-flex items-center gap-1 font-semibold text-sky-300">
                      <Stethoscope className="w-3 h-3" /> Clinic Preview
                    </span>
                    <span>4 Pages</span>
                  </div>
                  <div className="h-24 rounded-xl overflow-hidden mb-2 border border-white/10">
                    <img
                      src={stockPhotos.clinicHero}
                      alt="Modern medical clinic interior"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-xs font-semibold text-white">Aurelia Dental &amp; Medical</div>
                  <div className="text-[10px] text-slate-400">Doctor profiles &amp; patient enquiry</div>
                </div>

                {/* Back-Right Window: Fitness Website Preview */}
                <div
                  style={{ transform: 'translateZ(35px)' }}
                  className="absolute right-0 top-6 w-[265px] rounded-2xl glass-dark p-3 border border-white/15 shadow-2xl"
                >
                  <div className="flex items-center justify-between text-[10px] text-slate-300 mb-2">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#93C5FD]">
                      <Dumbbell className="w-3 h-3" /> Fitness Preview
                    </span>
                    <span>4 Pages</span>
                  </div>
                  <div className="h-24 rounded-xl overflow-hidden mb-2 border border-white/10">
                    <img
                      src={stockPhotos.fitnessHero}
                      alt="Modern fitness gym training environment"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-xs font-semibold text-white">Apex Form Studio</div>
                  <div className="text-[10px] text-slate-400">Programmes &amp; trainer showcase</div>
                </div>

                {/* Center-Front Dominant Window: Business Website + Conversion Dashboard */}
                <div
                  style={{ transform: 'translateZ(75px)' }}
                  className="absolute left-1/2 -translate-x-1/2 top-[138px] w-[420px] rounded-3xl glass-dark p-4 border border-white/20 shadow-[0_32px_80px_rgba(0,0,0,0.85)]"
                >
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/10">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white/40" />
                      <span className="w-2 h-2 rounded-full bg-white/25" />
                      <span className="w-2 h-2 rounded-full bg-white/15" />
                    </div>
                    <span className="text-[11px] font-medium text-slate-300">
                      northbridge.demo · Business Preview
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#2563EB] text-[10px] font-bold text-white">
                      ₹5,999
                    </span>
                  </div>

                  <div className="relative h-36 rounded-2xl overflow-hidden border border-white/10 mb-3">
                    <img
                      src={stockPhotos.bizHero}
                      alt="Modern corporate advisory workspace"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/90 via-[#08090D]/30 to-transparent flex flex-col justify-end p-3.5">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#93C5FD]">
                        Business / Consultancy
                      </div>
                      <div className="text-sm font-bold text-white">
                        Clear Strategy for Growing Businesses.
                      </div>
                    </div>
                  </div>

                  {/* Translucent Conversion Dashboard Strip */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
                      <div className="flex items-center gap-1 text-[10px] text-[#93C5FD]">
                        <BarChart2 className="w-3 h-3" /> Anatomy
                      </div>
                      <div className="text-xs font-bold text-white mt-0.5">₹4,000 FREE</div>
                    </div>
                    <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
                      <div className="flex items-center gap-1 text-[10px] text-slate-300">
                        <Activity className="w-3 h-3 text-[#60A5FA]" /> Timeline
                      </div>
                      <div className="text-xs font-bold text-white mt-0.5">3 Days</div>
                    </div>
                    <div className="rounded-xl bg-[#2563EB]/25 border border-[#3B82F6]/40 p-2.5">
                      <div className="flex items-center gap-1 text-[10px] text-[#93C5FD]">
                        <MousePointerClick className="w-3 h-3" /> Goal
                      </div>
                      <div className="text-xs font-bold text-white mt-0.5">Enquiries</div>
                    </div>
                  </div>
                </div>

                {/* Floating Bottom-Left UI Badge */}
                <div
                  style={{ transform: 'translateZ(95px)' }}
                  className="absolute left-4 bottom-6 rounded-2xl glass-dark px-4 py-3 border border-white/20 flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#2563EB] flex items-center justify-center">
                    <Layers className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">5 Multi-Page Demos</div>
                    <div className="text-[10px] text-slate-300">Explore 4 pages each</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Mobile & Tablet Layered Composition (< lg) */}
            <div className="lg:hidden space-y-3.5">
              <div className="rounded-3xl glass-dark p-3.5 border border-white/15">
                <div className="flex items-center justify-between text-[11px] text-slate-300 mb-2.5">
                  <span className="font-semibold text-white">Business &amp; Conversion Preview</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#2563EB] text-[10px] font-bold text-white">
                    ₹5,999 Offer
                  </span>
                </div>
                <div className="relative h-40 sm:h-48 rounded-2xl overflow-hidden border border-white/10">
                  <img
                    src={stockPhotos.bizHero}
                    alt="Modern corporate advisory workspace"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/90 via-[#08090D]/25 to-transparent flex flex-col justify-end p-4">
                    <div className="text-[11px] text-[#93C5FD] font-semibold">
                      Conversion-Focused Structure
                    </div>
                    <div className="text-sm font-bold text-white">
                      Designed to turn attention into customer enquiries.
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl glass-dark p-3 border border-white/12">
                  <div className="h-20 rounded-xl overflow-hidden mb-2">
                    <img
                      src={stockPhotos.clinicHero}
                      alt="Clinic preview"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="text-xs font-semibold text-white">Clinic Demo</div>
                  <div className="text-[11px] text-slate-400">4-Page Healthcare</div>
                </div>
                <div className="rounded-2xl glass-dark p-3 border border-white/12">
                  <div className="h-20 rounded-xl overflow-hidden mb-2">
                    <img
                      src={stockPhotos.fitnessHero}
                      alt="Fitness preview"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="text-xs font-semibold text-white">Fitness Demo</div>
                  <div className="text-[11px] text-slate-400">4-Page Studio</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
