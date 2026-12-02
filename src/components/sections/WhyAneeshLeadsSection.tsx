import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Layers, PhoneCall, Smartphone, Zap } from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';

const PILLAR_ICONS = [Layers, Compass, Smartphone, Zap, PhoneCall];

export const WhyAneeshLeadsSection: React.FC = () => {
  return (
    <section className="relative py-16 sm:py-24 bg-[#0D0F14] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-3.5 py-1 rounded-full glass-dark-subtle text-[11px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA] mb-3">
            The Aneesh Leads Standard
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-white leading-tight">
            {agencyConfig.whyUs.headline}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            {agencyConfig.whyUs.subheading}
          </p>
        </motion.div>

        {/* 5 Floating 3D-Styled Glass Panels */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5"
          style={{ perspective: '1200px' }}
        >
          {agencyConfig.whyUs.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx];
            const spanClass =
              idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4, rotateX: 2 }}
                className={`${spanClass} rounded-3xl glass-dark p-6 sm:p-7 border border-white/12`}
              >
                <div className="w-11 h-11 rounded-2xl bg-[#2563EB]/20 border border-[#3B82F6]/35 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#60A5FA]" />
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
