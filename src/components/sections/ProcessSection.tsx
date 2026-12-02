import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Code2, Compass, Info, Rocket } from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';

const DAY_ICONS = [Compass, Code2, Rocket];

export const ProcessSection: React.FC = () => {
  const [activeDay, setActiveDay] = useState(0);

  return (
    <section
      id="process"
      className="relative py-16 sm:py-24 bg-[#F8FAFC] text-[#0A0B0F] border-y border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB] shadow-sm mb-3">
            Three-Day Delivery
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-[#0A0B0F] leading-tight">
            {agencyConfig.process.headline}
          </h2>
        </motion.div>

        {/* Desktop Animated Timeline Connector */}
        <div className="hidden lg:block relative mb-8 px-12">
          <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <motion.div
              animate={{ width: `${((activeDay + 1) / 3) * 100}%` }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="h-full rounded-full bg-[#2563EB]"
            />
          </div>
          <div className="flex justify-between -mt-3.5">
            {agencyConfig.process.days.map((d, idx) => (
              <button
                key={d.day}
                type="button"
                onClick={() => setActiveDay(idx)}
                className={`px-3.5 py-1 rounded-full text-xs font-bold border transition-all ${
                  idx <= activeDay
                    ? 'bg-[#2563EB] border-[#2563EB] text-white shadow-blue-subtle'
                    : 'bg-white border-slate-300 text-slate-600'
                }`}
              >
                {d.day} — {d.title}
              </button>
            ))}
          </div>
        </div>

        {/* Three Large Floating 3D Glass Cards */}
        <div className="relative space-y-5 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-6">
          <div
            aria-hidden="true"
            className="lg:hidden absolute left-6 top-8 bottom-8 w-0.5 bg-slate-200"
          />

          {agencyConfig.process.days.map((dayItem, idx) => {
            const Icon = DAY_ICONS[idx];
            const isSelected = activeDay === idx;
            return (
              <motion.div
                key={dayItem.day}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                whileHover={{ y: -4 }}
                onClick={() => setActiveDay(idx)}
                className="relative pl-14 lg:pl-0 cursor-pointer"
              >
                <span
                  className={`lg:hidden absolute left-3.5 top-7 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    isSelected
                      ? 'bg-[#2563EB] border-[#2563EB]'
                      : 'bg-white border-slate-300'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </span>

                <div
                  className={`h-full rounded-3xl glass-light p-6 sm:p-7 transition-all duration-200 border ${
                    isSelected
                      ? 'border-[#2563EB]/50 ring-2 ring-[#2563EB]/15'
                      : 'border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A0B0F] tracking-tight">
                      {dayItem.day}
                    </span>
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center border ${
                        isSelected
                          ? 'bg-[#2563EB] border-[#2563EB] text-white shadow-blue-subtle'
                          : 'bg-white border-slate-200 text-[#2563EB]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                    {dayItem.title}
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-800 mt-1.5 mb-4">
                    {dayItem.description}
                  </p>

                  <ul className="space-y-2 pt-3 border-t border-slate-200/70">
                    {dayItem.bullets.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                      >
                        <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 max-w-3xl mx-auto rounded-2xl bg-white/85 border border-slate-200 px-4 py-3.5 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-slate-700">
          <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5 sm:mt-0" />
          <span>{agencyConfig.process.note}</span>
        </div>
      </div>
    </section>
  );
};
