import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Check, Sparkles } from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';

interface OfferSectionProps {
  onClaimOffer: () => void;
}

export const OfferSection: React.FC<OfferSectionProps> = ({ onClaimOffer }) => {
  const { genuineDeadline, genuineSlots } = agencyConfig.limitedOfferMeta;

  return (
    <section
      id="offer"
      className="relative py-16 sm:py-24 bg-[#F4F6FA] text-[#0A0B0F] border-y border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-3">
            <span className="px-3.5 py-1 rounded-full bg-[#2563EB] text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-blue-subtle">
              {agencyConfig.limitedOfferMeta.label}
            </span>
            {genuineDeadline && (
              <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700">
                {genuineDeadline}
              </span>
            )}
            {genuineSlots && (
              <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700">
                {genuineSlots}
              </span>
            )}
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-[#0A0B0F] leading-tight">
            {agencyConfig.limitedOffer.heading}
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {agencyConfig.limitedOffer.supporting}
          </p>
        </motion.div>

        {/* Cinematic Pricing Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Dominant Pricing Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 rounded-3xl bg-[#0B0D13] text-white p-6 sm:p-8 shadow-glass-light border border-slate-800"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#60A5FA]">
                {agencyConfig.limitedOffer.packageLabel}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-semibold text-white">
                LIMITED-TIME
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display font-bold text-5xl sm:text-6xl tracking-tight text-white">
                {agencyConfig.limitedOffer.price}
              </span>
              <span className="text-xs sm:text-sm text-slate-400">One-time design fee</span>
            </div>

            {/* Free Bonus Box */}
            <div className="mt-6 rounded-2xl bg-white/[0.06] border border-white/15 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#93C5FD]">
                  <Sparkles className="w-3.5 h-3.5" />
                  FREE BONUS
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#2563EB] text-[10px] font-bold text-white">
                  WORTH ₹4,000
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-white leading-relaxed">
                {agencyConfig.limitedOffer.freeBonusTitle}
              </p>
            </div>

            <button
              onClick={onClaimOffer}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-sm sm:text-base font-semibold text-white btn-electric min-h-[48px]"
            >
              <span>{agencyConfig.limitedOffer.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Right: 9 Translucent Horizontal Glass Bars */}
          <div className="lg:col-span-7 space-y-2.5">
            <div className="flex items-center justify-between px-1 mb-1">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-600">
                INCLUDED IN THE ₹5,999 PACKAGE
              </span>
              <span className="text-xs font-semibold text-[#2563EB]">All 9 Included</span>
            </div>

            {agencyConfig.limitedOffer.inclusions.map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                className="glass-light rounded-2xl px-4 py-3.5 flex items-center gap-3.5"
              >
                <span className="w-7 h-7 rounded-xl bg-[#2563EB]/10 border border-[#2563EB]/25 flex items-center justify-center shrink-0 text-xs font-bold text-[#2563EB]">
                  {idx + 1}
                </span>
                <span className="text-sm sm:text-[15px] font-medium text-[#0A0B0F] flex-1">
                  {item}
                </span>
                <Check className="w-4 h-4 text-[#2563EB] shrink-0" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Clear Exclusions */}
        <div className="mt-8 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200 p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-4 h-4 text-[#2563EB]" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#0A0B0F]">
              Clear Package Exclusions &amp; Conditions
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {agencyConfig.limitedOffer.exclusions.map((ex) => (
              <div key={ex} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                <span>{ex}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
