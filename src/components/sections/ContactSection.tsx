import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { agencyConfig } from '../../config/agencyConfig';

interface ContactSectionProps {
  selectedAddons: string[];
  onToggleAddon: (title: string) => void;
  presetCategory?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedAddons,
  onToggleAddon,
  presetCategory,
}) => {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [category, setCategory] = useState(agencyConfig.contactSection.categories[0]);
  const [requirements, setRequirements] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedData, setSubmittedData] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    if (presetCategory) {
      const match = agencyConfig.contactSection.categories.find((c) =>
        c.toLowerCase().includes(presetCategory.toLowerCase().split(' ')[0])
      );
      if (match) setCategory(match);
    }
  }, [presetCategory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanBiz = businessName.trim();
    const cleanPhone = whatsapp.trim();
    const digits = cleanPhone.replace(/\D/g, '');
    const cleanReq = requirements.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanBiz.length < 2) {
      setErrorMsg('Please enter your business name.');
      return;
    }
    if (digits.length < 8 || digits.length > 15) {
      setErrorMsg('Please enter a valid WhatsApp phone number.');
      return;
    }
    if (cleanReq.length < 8) {
      setErrorMsg('Please briefly describe your website requirements.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          businessName: cleanBiz,
          whatsapp: cleanPhone,
          category,
          requirements: cleanReq,
          addons: selectedAddons,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit your enquiry.');
      }
      setSubmittedData({ id: data.id, name: cleanName });
      setName('');
      setBusinessName('');
      setWhatsapp('');
      setRequirements('');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to reach the enquiry backend. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const configuredWhatsapp = agencyConfig.contact.whatsappNumber;
  const configuredEmail = agencyConfig.contact.email;

  const buildWhatsAppLink = () => {
    const cleanDigits = configuredWhatsapp.replace(/\D/g, '');
    const summary = `Hello ANEESH LEADS! Name: ${name || 'Prospective Client'}, Business: ${
      businessName || 'My Business'
    }, Category: ${category}${
      selectedAddons.length > 0 ? `, Add-ons: ${selectedAddons.join(', ')}` : ''
    }`;
    return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(summary)}`;
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24 bg-[#08090D] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Pitch */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-block px-4 py-1.5 rounded-full bg-[#2563EB]/20 border border-[#3B82F6]/40 text-[11px] font-bold tracking-wider text-[#93C5FD]">
              {agencyConfig.contactSection.offerLabel}
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-white leading-tight">
              {agencyConfig.contactSection.headline}
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              One call. A clear strategy. A custom website built around your customers and delivered in 3 days.
            </p>

            <div className="rounded-3xl glass-dark p-5 sm:p-6 space-y-3.5 border border-white/15">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                <MessageCircle className="w-4 h-4 text-[#60A5FA]" />
                <span>Direct WhatsApp &amp; Strategy Call</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Share your WhatsApp number in the enquiry form so ANEESH LEADS can reach out directly to confirm your Day 01 strategy call.
              </p>

              {(configuredWhatsapp || configuredEmail) && (
                <div className="pt-2 flex flex-col gap-2.5">
                  {configuredWhatsapp && (
                    <a
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full btn-electric text-xs sm:text-sm font-semibold text-white min-h-[44px]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  )}
                  {configuredEmail && (
                    <a
                      href={`mailto:${configuredEmail}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full glass-dark-subtle text-xs sm:text-sm font-medium text-white hover:bg-white/10 min-h-[44px]"
                    >
                      <Mail className="w-4 h-4 text-[#60A5FA]" />
                      <span>{configuredEmail}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 rounded-3xl glass-dark p-5 sm:p-8 border border-white/15">
            {submittedData ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#2563EB]/25 border border-[#3B82F6]/50 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-[#60A5FA]" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">
                  Project Brief Received
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  Thank you, <strong>{submittedData.name}</strong>. Your enquiry (ref{' '}
                  <code className="text-xs text-[#93C5FD]">{submittedData.id.slice(0, 8)}</code>) is saved securely in our system.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="px-6 py-3 rounded-full glass-dark-subtle hover:bg-white/10 text-xs sm:text-sm font-semibold text-white"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                    {agencyConfig.contactSection.cta}
                  </h3>
                  <span className="text-xs font-semibold text-[#60A5FA]">₹5,999 Limited Offer</span>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-500/15 border border-red-400/35 text-xs sm:text-sm text-red-200"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-[#0A0B0F]/90 border border-white/15 focus:border-[#3B82F6] focus:outline-none text-sm text-white min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-business" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Business Name *
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Your business or brand"
                      className="w-full px-4 py-3 rounded-xl bg-[#0A0B0F]/90 border border-white/15 focus:border-[#3B82F6] focus:outline-none text-sm text-white min-h-[44px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="contact-whatsapp" className="block text-xs font-medium text-slate-300 mb-1.5">
                      WhatsApp Number *
                    </label>
                    <input
                      id="contact-whatsapp"
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+91 9XXXXXXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-[#0A0B0F]/90 border border-white/15 focus:border-[#3B82F6] focus:outline-none text-sm text-white min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-category" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Business Category *
                    </label>
                    <select
                      id="contact-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#0A0B0F]/90 border border-white/15 focus:border-[#3B82F6] focus:outline-none text-sm text-white min-h-[44px]"
                    >
                      {agencyConfig.contactSection.categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-requirements" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Website Requirements *
                  </label>
                  <textarea
                    id="contact-requirements"
                    rows={3}
                    required
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Tell us about your services, audience, and preferred demo style..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0B0F]/90 border border-white/15 focus:border-[#3B82F6] focus:outline-none text-sm text-white resize-none"
                  />
                </div>

                <div>
                  <div className="text-xs font-medium text-slate-300 mb-2">
                    Additional Features (Optional — Paid Separately)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {agencyConfig.addons.items.map((addon) => {
                      const active = selectedAddons.includes(addon.title);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => onToggleAddon(addon.title)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                            active
                              ? 'bg-[#2563EB] border-[#3B82F6] text-white'
                              : 'bg-white/[0.05] border-white/10 text-slate-300 hover:border-white/25'
                          }`}
                        >
                          {addon.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full btn-electric text-sm sm:text-base font-semibold text-white disabled:opacity-60 min-h-[48px]"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : agencyConfig.contactSection.cta}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
