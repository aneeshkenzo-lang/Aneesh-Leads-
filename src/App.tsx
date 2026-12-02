import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ActiveRoute } from './types';
import { Navbar, AneeshLogoMark } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { OfferSection } from './components/sections/OfferSection';
import { WebsiteAnatomySection } from './components/sections/WebsiteAnatomySection';
import { ProcessSection } from './components/sections/ProcessSection';
import { WorkShowcaseSection } from './components/sections/WorkShowcaseSection';
import { AddonsSection } from './components/sections/AddonsSection';
import { WhyAneeshLeadsSection } from './components/sections/WhyAneeshLeadsSection';
import { FaqSection } from './components/sections/FaqSection';
import { ContactSection } from './components/sections/ContactSection';

import { DemoShell } from './demos/DemoShell';
import { ClinicDemo, ClinicPage } from './demos/ClinicDemo';
import { FitnessDemo, FitnessPage } from './demos/FitnessDemo';
import { RestaurantDemo, RestaurantPage } from './demos/RestaurantDemo';
import { BusinessDemo, BusinessPage } from './demos/BusinessDemo';
import { EcommerceDemo, EcommercePage } from './demos/EcommerceDemo';

const DEMO_ROUTES: ActiveRoute[] = [
  'demo-clinic',
  'demo-fitness',
  'demo-restaurant',
  'demo-business',
  'demo-ecommerce',
];

function parseHash(): { route: ActiveRoute; page: string } {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const parts = raw.split('/').filter(Boolean);
  if (parts[0] === 'demo' && parts[1]) {
    const candidate = `demo-${parts[1]}` as ActiveRoute;
    if (DEMO_ROUTES.includes(candidate)) {
      return { route: candidate, page: parts[2] || 'home' };
    }
  }
  if (DEMO_ROUTES.includes(raw as ActiveRoute)) {
    return { route: raw as ActiveRoute, page: 'home' };
  }
  return { route: 'home', page: 'home' };
}

export const App: React.FC = () => {
  const initial = parseHash();
  const [currentRoute, setCurrentRoute] = useState<ActiveRoute>(initial.route);
  const [demoPage, setDemoPage] = useState<string>(initial.page);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [presetCategory, setPresetCategory] = useState<string | undefined>(undefined);
  const [introVisible, setIntroVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIntroVisible(false);
      return;
    }
    const timer = setTimeout(() => setIntroVisible(false), 380);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onHash = () => {
      const parsed = parseHash();
      setCurrentRoute(parsed.route);
      setDemoPage(parsed.page);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (currentRoute !== 'home') {
      window.scrollTo(0, 0);
    }
  }, [currentRoute]);

  const navigateHome = () => {
    window.location.hash = '';
    setCurrentRoute('home');
    setDemoPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDemo = (route: ActiveRoute, page = 'home') => {
    const slug = route.replace('demo-', '');
    window.location.hash = `#/demo/${slug}/${page}`;
    setCurrentRoute(route);
    setDemoPage(page);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const changeDemoPage = (page: string) => {
    const slug = currentRoute.replace('demo-', '');
    window.location.hash = `#/demo/${slug}/${page}`;
    setDemoPage(page);
  };

  const scrollToSection = (sectionId: string) => {
    if (currentRoute !== 'home') {
      window.location.hash = '';
      setCurrentRoute('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleAddon = (title: string) => {
    setSelectedAddons((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const validClinicPage: ClinicPage = ['home', 'about', 'services', 'contact'].includes(demoPage)
    ? (demoPage as ClinicPage)
    : 'home';
  const validFitnessPage: FitnessPage = ['home', 'programmes', 'about', 'contact'].includes(demoPage)
    ? (demoPage as FitnessPage)
    : 'home';
  const validRestPage: RestaurantPage = ['home', 'menu', 'about', 'contact'].includes(demoPage)
    ? (demoPage as RestaurantPage)
    : 'home';
  const validBizPage: BusinessPage = ['home', 'about', 'services', 'contact'].includes(demoPage)
    ? (demoPage as BusinessPage)
    : 'home';
  const validEcomPage: EcommercePage = ['home', 'shop', 'product', 'cart'].includes(demoPage)
    ? (demoPage as EcommercePage)
    : 'home';

  return (
    <>
      {/* Brief Cinematic Loading Curtain */}
      <AnimatePresence>
        {introVisible && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[100] bg-[#08090D] flex items-center justify-center pointer-events-none"
          >
            <div className="flex items-center gap-3">
              <AneeshLogoMark className="w-10 h-10" />
              <span className="font-display font-bold text-lg tracking-[0.2em] text-white">
                ANEESH LEADS
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {currentRoute !== 'home' ? (
        <DemoShell
          currentRoute={currentRoute}
          onBackHome={navigateHome}
          onSwitchDemo={(r) => openDemo(r, 'home')}
          onStartProject={(cat) => {
            setPresetCategory(cat);
            navigateHome();
            setTimeout(() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }, 120);
          }}
        >
          {currentRoute === 'demo-clinic' && (
            <ClinicDemo activePage={validClinicPage} onChangePage={changeDemoPage} />
          )}
          {currentRoute === 'demo-fitness' && (
            <FitnessDemo activePage={validFitnessPage} onChangePage={changeDemoPage} />
          )}
          {currentRoute === 'demo-restaurant' && (
            <RestaurantDemo activePage={validRestPage} onChangePage={changeDemoPage} />
          )}
          {currentRoute === 'demo-business' && (
            <BusinessDemo activePage={validBizPage} onChangePage={changeDemoPage} />
          )}
          {currentRoute === 'demo-ecommerce' && (
            <EcommerceDemo activePage={validEcomPage} onChangePage={changeDemoPage} />
          )}
        </DemoShell>
      ) : (
        <div className="min-h-screen bg-[#08090D] text-white">
          <Navbar
            currentRoute={currentRoute}
            onNavigateHome={navigateHome}
            onScrollTo={scrollToSection}
          />

          <main>
            <HeroSection
              onClaimWebsite={() => scrollToSection('contact')}
              onExploreWork={() => scrollToSection('work')}
            />

            <OfferSection onClaimOffer={() => scrollToSection('contact')} />

            <WebsiteAnatomySection />

            <ProcessSection />

            <WorkShowcaseSection onOpenDemo={(r) => openDemo(r, 'home')} />

            <AddonsSection
              selectedAddons={selectedAddons}
              onToggleAddon={toggleAddon}
              onDiscussAddons={() => scrollToSection('contact')}
            />

            <WhyAneeshLeadsSection />

            <FaqSection />

            <ContactSection
              selectedAddons={selectedAddons}
              onToggleAddon={toggleAddon}
              presetCategory={presetCategory}
            />
          </main>

          <Footer onScrollTo={scrollToSection} />
        </div>
      )}
    </>
  );
};

export default App;
