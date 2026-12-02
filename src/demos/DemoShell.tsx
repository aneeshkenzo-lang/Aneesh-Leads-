import React from 'react';
import { ArrowLeft, ArrowRight, Globe } from 'lucide-react';
import { agencyConfig } from '../config/agencyConfig';
import { ActiveRoute } from '../types';

interface DemoShellProps {
  currentRoute: ActiveRoute;
  onBackHome: () => void;
  onSwitchDemo: (route: ActiveRoute) => void;
  onStartProject: (categoryLabel: string) => void;
  children: React.ReactNode;
}

export const DemoShell: React.FC<DemoShellProps> = ({
  currentRoute,
  onBackHome,
  onSwitchDemo,
  onStartProject,
  children,
}) => {
  const activeDemo = agencyConfig.demos.find((d) => d.route === currentRoute);

  return (
    <div className="min-h-screen bg-[#08090D] text-white">
      {/* Top Aneesh Leads Demo Switcher Bar */}
      <div className="sticky top-0 z-50 bg-[#0A0B0F]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.08] hover:bg-white/15 border border-white/15 text-xs font-semibold text-white min-h-[40px] whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to ANEESH LEADS</span>
            </button>

            <div className="hidden 2xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs text-slate-300">
              <Globe className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>{activeDemo?.domainLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full py-0.5">
            {agencyConfig.demos.map((demo) => {
              const active = demo.route === currentRoute;
              return (
                <button
                  type="button"
                  key={demo.key}
                  onClick={() => onSwitchDemo(demo.route)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white/[0.06] text-slate-300 hover:text-white'
                  }`}
                >
                  {demo.category
                    .replace('PREMIUM ', '')
                    .replace(' WEBSITE', '')
                    .replace(' / CONSULTANCY', '')}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onStartProject(activeDemo?.category || 'Business Website')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-electric text-xs font-semibold text-white shrink-0 whitespace-nowrap"
          >
            <span>
              {activeDemo?.includedInOffer
                ? 'Claim Website — ₹5,999'
                : 'Request Custom Quote'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {activeDemo && !activeDemo.includedInOffer && (
          <div className="bg-amber-500/15 border-t border-amber-400/25 px-4 py-1.5 text-center text-[11px] sm:text-xs text-amber-200">
            Demonstration Only — E-commerce functionality is NOT included in the ₹5,999 package and requires a separate quotation.
          </div>
        )}
      </div>

      <main>{children}</main>
    </div>
  );
};
