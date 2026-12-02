import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MousePointerClick, Shield, Sparkles } from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';
import { stockPhotos } from '../../config/stockPhotos';

export const WebsiteAnatomySection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStage = agencyConfig.anatomy.stages[activeIdx];

  return (
    <section className="relative py-16 sm:py-24 bg-[#0B0D13] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-dark-subtle text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" />
            <span className="text-slate-300 line-through">₹4,000</span>
            <span className="text-[#60A5FA] font-bold">FREE BONUS WITH ₹5,999 PACKAGE</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-white leading-tight">
            {agencyConfig.anatomy.headline}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            {agencyConfig.anatomy.subheading}
          </p>
        </motion.div>

        {/* Animated Visitor Journey Strip */}
        <div className="mb-10 rounded-2xl glass-dark p-4 sm:p-5 border border-white/12">
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-2 sm:gap-3">
            {agencyConfig.anatomy.journeySteps.map((step, idx) => (
              <React.Fragment key={step}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className={`flex-1 min-w-[96px] sm:min-w-[115px] lg:min-w-0 text-center px-3 py-2.5 rounded-xl border text-xs font-bold tracking-wider ${
                    idx === 4
                      ? 'bg-[#2563EB] border-[#3B82F6] text-white shadow-blue-subtle'
                      : 'bg-white/[0.06] border-white/12 text-slate-100'
                  }`}
                >
                  {step}
                </motion.div>
                {idx < agencyConfig.anatomy.journeySteps.length - 1 && (
                  <span className="hidden lg:inline text-[#60A5FA] font-bold">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 6 Stages + Realistic 3D Perspective Wireframe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 6 Selectable Conversion Stages */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {agencyConfig.anatomy.stages.map((stage, idx) => {
              const selected = activeIdx === idx;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`text-left rounded-2xl p-4 border transition-all ${
                    selected
                      ? 'glass-dark border-[#3B82F6]/60 shadow-blue-subtle'
                      : 'glass-dark-subtle border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 ${
                        selected ? 'bg-[#2563EB] text-white' : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {stage.num}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-white">
                        {stage.title}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Realistic 3D Wireframe UI Preview */}
          <div className="lg:col-span-7" style={{ perspective: '1300px' }}>
            <motion.div
              animate={{ rotateY: -2.5, rotateX: 1.5 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl glass-dark p-4 sm:p-6 border border-white/15 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                <span className="text-[11px] font-medium text-slate-300">
                  Website Anatomy Blueprint — {activeStage.wireframeTitle}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#2563EB]/25 text-[10px] font-bold text-[#93C5FD]">
                  Stage {activeStage.num}
                </span>
              </div>

              {/* Realistic UI Preview with Stock Photography + Floating Stage Labels */}
              <div className="space-y-3.5">
                {/* 01 & 02: Hero + Business Introduction Preview */}
                <div
                  onClick={() => setActiveIdx(0)}
                  className={`cursor-pointer relative rounded-2xl overflow-hidden border transition-all ${
                    activeIdx <= 1
                      ? 'border-[#3B82F6]/65 ring-1 ring-[#3B82F6]/40'
                      : 'border-white/12'
                  }`}
                >
                  <div className="h-36 sm:h-44 relative">
                    <img
                      src={stockPhotos.heroStudio}
                      alt="Business website interface preview"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#08090D]/92 via-[#08090D]/70 to-transparent p-4 sm:p-5 flex flex-col justify-between">
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#2563EB] text-[10px] font-bold text-white">
                          01 · First Impression
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md text-[10px] text-white">
                          02 · Business Introduction
                        </span>
                      </div>
                      <div>
                        <div className="text-sm sm:text-base font-bold text-white">
                          Clear Value Proposition Above the Fold
                        </div>
                        <div className="text-[11px] text-slate-300 mt-0.5">
                          Visitors immediately understand what you offer &amp; who it is for.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 03 & 04: Services + Trust Elements */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div
                    onClick={() => setActiveIdx(2)}
                    className={`cursor-pointer rounded-2xl p-4 border transition-all ${
                      activeIdx === 2
                        ? 'bg-[#2563EB]/15 border-[#3B82F6]/60'
                        : 'bg-white/[0.04] border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase text-[#93C5FD]">
                        03 · Services &amp; Benefits
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2.5 w-3/4 rounded bg-white/70" />
                      <div className="h-2 w-full rounded bg-white/25" />
                      <div className="h-2 w-5/6 rounded bg-white/25" />
                    </div>
                  </div>

                  <div
                    onClick={() => setActiveIdx(3)}
                    className={`cursor-pointer rounded-2xl p-4 border transition-all ${
                      activeIdx === 3
                        ? 'bg-[#2563EB]/15 border-[#3B82F6]/60'
                        : 'bg-white/[0.04] border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase text-[#93C5FD]">
                        04 · Trust-Building Elements
                      </span>
                      <Shield className="w-3.5 h-3.5 text-[#60A5FA]" />
                    </div>
                    <div className="text-xs text-slate-200 leading-relaxed">
                      Real imagery, transparent terms, and clear process steps.
                    </div>
                  </div>
                </div>

                {/* 05 & 06: Strategic CTA & Enquiry Opportunities */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div
                    onClick={() => setActiveIdx(4)}
                    className={`cursor-pointer rounded-2xl p-4 border transition-all ${
                      activeIdx === 4
                        ? 'bg-[#2563EB]/15 border-[#3B82F6]/60'
                        : 'bg-white/[0.04] border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold uppercase text-[#93C5FD]">
                        05 · Strategic CTA Placement
                      </span>
                      <MousePointerClick className="w-3.5 h-3.5 text-[#60A5FA]" />
                    </div>
                    <div className="text-xs text-slate-200">
                      Prompt visitors right at peak clarity moments.
                    </div>
                  </div>

                  <div
                    onClick={() => setActiveIdx(5)}
                    className={`cursor-pointer rounded-2xl p-4 border transition-all ${
                      activeIdx === 5
                        ? 'bg-[#2563EB]/15 border-[#3B82F6]/60'
                        : 'bg-white/[0.04] border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold uppercase text-white">
                        06 · Enquiry Opportunities
                      </span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#60A5FA]" />
                    </div>
                    <div className="text-xs text-slate-200">
                      Simple validated form &amp; direct WhatsApp action.
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
