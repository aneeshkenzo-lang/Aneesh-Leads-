import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';
import { AneeshLogoMark } from './Navbar';

interface FooterProps {
  onScrollTo: (id: string) => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'offer', label: 'Offer' },
  { id: 'work', label: 'Portfolio' },
  { id: 'addons', label: 'Add-ons' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export const Footer: React.FC<FooterProps> = ({ onScrollTo }) => {
  const configuredWhatsapp = agencyConfig.contact.whatsappNumber;
  const configuredEmail = agencyConfig.contact.email;

  return (
    <footer className="bg-[#08090C] text-white border-t border-white/10 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5">
              <AneeshLogoMark className="w-8 h-8" />
              <span className="font-display font-bold text-base tracking-tight text-white">
                {agencyConfig.brand}
              </span>
            </div>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-400">
              {agencyConfig.tagline}
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-4 sm:gap-6">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => onScrollTo(link.id)}
                className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors min-h-[36px]"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Conditional Contact Links (Only shown when configured) */}
          {(configuredWhatsapp || configuredEmail) && (
            <div className="flex flex-wrap items-center gap-3">
              {configuredWhatsapp && (
                <a
                  href={`https://wa.me/${configuredWhatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass-dark-subtle text-xs text-white hover:bg-white/10"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#60A5FA]" />
                  <span>WhatsApp</span>
                </a>
              )}
              {configuredEmail && (
                <a
                  href={`mailto:${configuredEmail}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass-dark-subtle text-xs text-white hover:bg-white/10"
                >
                  <Mail className="w-3.5 h-3.5 text-[#60A5FA]" />
                  <span>{configuredEmail}</span>
                </a>
              )}
            </div>
          )}
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>
            © {new Date().getFullYear()} {agencyConfig.brand}. All rights reserved.
          </span>
          <span>Complete Website Design — ₹5,999 · Delivered in 3 Days</span>
        </div>
      </div>
    </footer>
  );
};
