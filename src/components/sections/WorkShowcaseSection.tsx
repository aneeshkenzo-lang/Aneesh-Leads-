import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Info, Layers, Sparkles } from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';
import { ActiveRoute } from '../../types';

interface WorkShowcaseSectionProps {
  onOpenDemo: (route: ActiveRoute) => void;
}

export const WorkShowcaseSection: React.FC<WorkShowcaseSectionProps> = ({ onOpenDemo }) => {
  return (
    <section id="work" className="relative py-16 sm:py-24 bg-[#08090D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-dark-subtle text-[11px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Multi-Page Website Demonstrations</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-white leading-tight">
            {agencyConfig.demosHeadline}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-400">
            Click any demonstration below to explore a full 4-page interactive concept website inside the Aneesh Leads experience.
          </p>
        </motion.div>

        {/* Browser-Frame Mockups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agencyConfig.demos.map((demo, idx) => (
            <motion.div
              key={demo.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              className={`rounded-3xl glass-dark p-5 flex flex-col justify-between border border-white/12 hover:border-[#3B82F6]/45 transition-all ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                {/* Browser Frame Header */}
                <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white/30" />
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                    <span className="w-2 h-2 rounded-full bg-white/15" />
                  </div>
                  <span className="text-[11px] text-slate-400 truncate">{demo.domainLabel}</span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.08] text-[10px] font-medium text-slate-200">
                    <Layers className="w-2.5 h-2.5 text-[#60A5FA]" />
                    {demo.pagesCount}-Page Demo
                  </span>
                </div>

                {/* Real Stock Photography Thumbnail inside Browser */}
                <div
                  onClick={() => onOpenDemo(demo.route)}
                  className="cursor-pointer relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 mb-4 group"
                >
                  <img
                    src={demo.thumbnail}
                    alt={`${demo.title} demonstration preview`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/85 via-transparent to-transparent flex items-end justify-between p-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#08090D]/80 backdrop-blur-md border border-white/15 text-[10px] font-semibold text-white">
                      {demo.pageNames.join(' · ')}
                    </span>
                  </div>
                </div>

                {/* Category & Title */}
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#2563EB]/20 border border-[#3B82F6]/35 text-[10px] font-bold uppercase tracking-wider text-[#93C5FD]">
                    {demo.category}
                  </span>
                  {!demo.includedInOffer && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-[10px] font-semibold text-amber-200">
                      Demo Only · Separate Quote
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-lg text-white">{demo.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                  {demo.tagline}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5">
                {!demo.includedInOffer && (
                  <div className="flex items-start gap-2 text-[11px] text-amber-200/90 bg-amber-500/10 border border-amber-400/20 rounded-xl p-2.5">
                    <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>
                      Demonstration only — E-commerce is NOT included in the ₹5,999 package and requires a separate quotation.
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onOpenDemo(demo.route)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-white/[0.08] hover:bg-[#2563EB] border border-white/15 hover:border-[#2563EB] text-xs sm:text-sm font-semibold text-white transition-all min-h-[44px]"
                >
                  <span>View Website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
