import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarClock,
  FilePlus2,
  Lock,
  Mail,
  MapPinned,
  PenTool,
  Search,
  ShoppingCart,
  Zap,
} from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';

interface AddonsSectionProps {
  selectedAddons: string[];
  onToggleAddon: (title: string) => void;
  onDiscussAddons: () => void;
}

const ADDON_ICONS = [
  FilePlus2,
  MapPinned,
  CalendarClock,
  Mail,
  Lock,
  ShoppingCart,
  Search,
  PenTool,
  Zap,
];

export const AddonsSection: React.FC<AddonsSectionProps> = ({
  selectedAddons,
  onToggleAddon,
  onDiscussAddons,
}) => {
  return (
    <section
      id="addons"
      className="relative py-16 sm:py-24 bg-[#F4F6FA] text-[#0A0B0F] border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB] shadow-sm mb-3">
            Optional Upgrades
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-[#0A0B0F] leading-tight">
            {agencyConfig.addons.headline}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {agencyConfig.addons.supporting}
          </p>
        </motion.div>

        {/* 9 Floating Translucent Service Cards with Relevant Photography */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {agencyConfig.addons.items.map((addon, idx) => {
            const Icon = ADDON_ICONS[idx];
            const selected = selectedAddons.includes(addon.title);
            return (
              <motion.button
                key={addon.id}
                type="button"
                onClick={() => onToggleAddon(addon.title)}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                whileHover={{ y: -3 }}
                className={`text-left rounded-3xl glass-light overflow-hidden transition-all border flex flex-col justify-between ${
                  selected
                    ? 'border-[#2563EB] ring-2 ring-[#2563EB]/25'
                    : 'border-slate-200/85 hover:border-slate-300'
                }`}
              >
                <div className="h-32 w-full relative overflow-hidden">
                  <img
                    src={addon.image}
                    alt={addon.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F]/75 via-[#0A0B0F]/20 to-transparent p-3.5 flex items-end justify-between">
                    <span className="w-9 h-9 rounded-xl bg-white/95 text-[#2563EB] flex items-center justify-center shadow-sm">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        selected
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-white/90 text-slate-800'
                      }`}
                    >
                      {selected ? 'Selected' : 'Additional Cost'}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-base text-[#0A0B0F]">
                      {addon.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {addon.description}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-10 text-center space-y-4">
          <p className="text-xs sm:text-sm font-medium text-slate-700">
            {agencyConfig.addons.note}
          </p>
          <button
            type="button"
            onClick={onDiscussAddons}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full btn-electric text-sm sm:text-base font-semibold text-white min-h-[48px]"
          >
            <span>{agencyConfig.addons.cta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
