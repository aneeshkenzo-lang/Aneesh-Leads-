import { DemoProjectSpec } from '../types';
import { stockPhotos } from './stockPhotos';

export const agencyConfig = {
  brand: 'ANEESH LEADS',
  tagline: 'Websites designed to turn attention into action.',
  // Configure actual business contact details via environment variables when ready.
  contact: {
    whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || '',
    email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || '',
  },

  // Optional genuine offer limits (leave blank when no fixed deadline/slots are enforced).
  limitedOfferMeta: {
    label: 'LIMITED-TIME OFFER',
    genuineDeadline: (import.meta.env.VITE_OFFER_DEADLINE as string | undefined)?.trim() || '',
    genuineSlots: (import.meta.env.VITE_OFFER_SLOTS as string | undefined)?.trim() || '',
  },

  nav: [
    { id: 'home', label: 'Home' },
    { id: 'offer', label: 'Our Offer' },
    { id: 'work', label: 'Work' },
    { id: 'addons', label: 'Add-ons' },
    { id: 'process', label: 'Process' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    headline: 'Your Business Deserves More Than Just a Website.',
    supporting:
      'Premium websites. Strategic design. Built to turn visitors into customers.',
    price: '₹5,999',
    packageLabel: 'COMPLETE WEBSITE DESIGN',
    anatomyLine: 'FREE Conversion-Focused Website Anatomy',
    anatomyValue: 'Worth ₹4,000.',
    limitedLabel: 'LIMITED-TIME OFFER.',
    primaryCta: 'Claim My Website',
    secondaryCta: 'Explore Our Work',
  },

  limitedOffer: {
    heading: 'A Premium Website. An Exclusive Launch Offer.',
    supporting:
      'Our ₹5,999 website design offer is available for a limited time. Get your business online with a professionally designed website and our conversion-focused Website Anatomy included free.',
    cta: 'Claim the ₹5,999 Offer',
    price: '₹5,999',
    packageLabel: 'COMPLETE WEBSITE DESIGN PACKAGE',
    inclusions: [
      'Complete custom website design and development.',
      'Mobile-responsive layouts.',
      'Conversion-focused Website Anatomy.',
      'Professionally structured website sections.',
      'Custom visual design.',
      'Functional navigation.',
      'Contact links.',
      'One strategy call.',
      'Three-day delivery.',
    ],
    freeBonusTitle: 'Conversion-Focused Website Anatomy worth ₹4,000.',
    exclusions: [
      'Domain registration is excluded.',
      'Web hosting is excluded.',
      'Basic SEO setup is excluded (available as a paid add-on).',
      'E-commerce functionality is excluded and requires an additional quotation.',
      'Optional add-on services are billed separately.',
    ],
  },

  anatomy: {
    headline: 'Every Section Has a Purpose.',
    subheading:
      'Get our Conversion-Focused Website Anatomy worth ₹4,000 included FREE with the ₹5,999 package.',
    journeySteps: ['VISITOR', 'INTEREST', 'TRUST', 'ACTION', 'ENQUIRY'],
    stages: [
      {
        num: '01',
        title: 'First impression.',
        description:
          'Visitors understand what your business offers within seconds through a clear headline, offer badge, and visual anchor.',
        wireframeTitle: 'Hero Clarity & Visual Hook',
      },
      {
        num: '02',
        title: 'Business introduction.',
        description:
          'Concise framing introduces who you serve and why your approach fits their needs without overwhelming text.',
        wireframeTitle: 'Focused Positioning Block',
      },
      {
        num: '03',
        title: 'Services and benefits.',
        description:
          'Scannable cards translate complex offerings into tangible customer outcomes.',
        wireframeTitle: 'Structured Service Architecture',
      },
      {
        num: '04',
        title: 'Trust-building elements.',
        description:
          'Authentic photography, transparent pricing conditions, and clear delivery milestones establish credibility.',
        wireframeTitle: 'Proof, Transparency & Craft',
      },
      {
        num: '05',
        title: 'Strategic CTA placement.',
        description:
          'Action buttons appear naturally right after key questions are answered along the scroll journey.',
        wireframeTitle: 'Contextual Decision Triggers',
      },
      {
        num: '06',
        title: 'Enquiry opportunities.',
        description:
          'Clean contact forms and direct channels remove friction so interested visitors convert into enquiries.',
        wireframeTitle: 'Frictionless Lead Capture',
      },
    ],
  },

  process: {
    headline: 'Three-Day Delivery Timeline.',
    note: 'Timely client content, imagery preferences, and feedback approvals are required to maintain the three-day schedule.',
    days: [
      {
        day: 'DAY 01',
        title: 'DISCOVERY',
        description:
          'Strategy call, business understanding, requirements and website anatomy.',
        bullets: [
          'One strategy call to align on goals',
          'Understand business positioning & audience',
          'Collect brand details & content inputs',
          'Map the ₹4,000 Website Anatomy structure',
        ],
      },
      {
        day: 'DAY 02',
        title: 'CREATION',
        description:
          'Website design, development, images, layouts and responsive implementation.',
        bullets: [
          'Custom visual design & glassmorphism UI',
          'Curated photography & section layout',
          'Full mobile-first & desktop build',
          'Navigation, forms & smooth transitions',
        ],
      },
      {
        day: 'DAY 03',
        title: 'DELIVERY',
        description:
          'Review, agreed corrections, final testing and delivery.',
        bullets: [
          'Guided walkthrough & visual review',
          'Complete agreed refinements',
          'Cross-device mobile & desktop QA',
          'Final website handover ready for launch',
        ],
      },
    ],
  },

  demosHeadline: 'See What Your Business Could Look Like.',
  demos: [
    {
      key: 'clinic',
      route: 'demo-clinic',
      category: 'PREMIUM CLINIC WEBSITE',
      title: 'Aurelia Medical & Dental Clinic',
      tagline:
        '4-page healthcare experience with clinic hero, doctor profiles, medical services, and patient enquiry.',
      domainLabel: 'aurelia-clinic.demo',
      thumbnail: stockPhotos.clinicHero,
      pagesCount: 4,
      pageNames: ['Home', 'About', 'Services', 'Contact'],
      includedInOffer: true,
      highlights: ['4 Complete Pages', 'Doctor Profiles', 'Patient Enquiry'],
    },
    {
      key: 'fitness',
      route: 'demo-fitness',
      category: 'FITNESS WEBSITE',
      title: 'Apex Form Athletic Studio',
      tagline:
        '4-page bold gym & coaching site featuring programmes, trainers, facility overview, and trial sign-up.',
      domainLabel: 'apexform.demo',
      thumbnail: stockPhotos.fitnessHero,
      pagesCount: 4,
      pageNames: ['Home', 'Programmes', 'About', 'Contact'],
      includedInOffer: true,
      highlights: ['4 Complete Pages', 'Training Programmes', 'Trainer Roster'],
    },
    {
      key: 'restaurant',
      route: 'demo-restaurant',
      category: 'RESTAURANT WEBSITE',
      title: 'Saffron & Stone Kitchen',
      tagline:
        '4-page hospitality showcase with culinary hero, categorised menu, story & interiors, and table enquiry.',
      domainLabel: 'saffronstone.demo',
      thumbnail: stockPhotos.restHero,
      pagesCount: 4,
      pageNames: ['Home', 'Menu', 'About', 'Contact'],
      includedInOffer: true,
      highlights: ['4 Complete Pages', 'Visual Menu', 'Table Reservations'],
    },
    {
      key: 'business',
      route: 'demo-business',
      category: 'BUSINESS / CONSULTANCY WEBSITE',
      title: 'Northbridge Advisory',
      tagline:
        '4-page corporate consultancy presence with value proposition, story & team, service pillars, and contact.',
      domainLabel: 'northbridge.demo',
      thumbnail: stockPhotos.bizHero,
      pagesCount: 4,
      pageNames: ['Home', 'About', 'Services', 'Contact'],
      includedInOffer: true,
      highlights: ['4 Complete Pages', 'Advisory Pillars', 'Lead Capture'],
    },
    {
      key: 'ecommerce',
      route: 'demo-ecommerce',
      category: 'E-COMMERCE WEBSITE',
      title: 'Kanso Studio Store',
      tagline:
        '4-page storefront demo with product hero, filterable shop, product variant view, and interactive cart.',
      domainLabel: 'kansostudio.demo',
      thumbnail: stockPhotos.ecomHero,
      pagesCount: 4,
      pageNames: ['Home', 'Shop', 'Product Details', 'Cart'],
      includedInOffer: false,
      highlights: ['4 Complete Pages', 'Filter & Cart', 'Separate Quotation'],
    },
  ] as DemoProjectSpec[],

  addons: {
    headline: 'Paid Add-On Services',
    supporting:
      'Build your website around your business requirements. Add extra functionality whenever you need it.',
    note: 'All add-ons are paid separately. Final pricing depends on your specific requirements.',
    cta: 'Discuss Additional Features',
    items: [
      {
        id: 'extra-pages',
        title: 'Extra Website Pages',
        description: 'Expand your website with dedicated service, case study, or landing pages.',
        image: stockPhotos.heroWorkspace,
      },
      {
        id: 'gbp',
        title: 'Google Business Profile Setup',
        description: 'Help establish and structure your local business presence on Google.',
        image: stockPhotos.bizHero,
      },
      {
        id: 'booking',
        title: 'Online Appointment Booking',
        description: 'Allow visitors to request or schedule appointments directly online.',
        image: stockPhotos.clinicHero,
      },
      {
        id: 'email-forms',
        title: 'Email Forms',
        description: 'Custom enquiry, callback, and structured lead-routing contact forms.',
        image: stockPhotos.heroStudio,
      },
      {
        id: 'client-portal',
        title: 'Client Portal',
        description: 'A dedicated login-based workspace for your active customers or patients.',
        image: stockPhotos.bizMeeting,
      },
      {
        id: 'ecommerce',
        title: 'E-commerce Integration',
        description: 'Product catalogues, shopping carts, and online checkout capability.',
        image: stockPhotos.ecomHero,
      },
      {
        id: 'basic-seo',
        title: 'Basic SEO Setup',
        description: 'Essential on-page metadata, semantic structure, and search indexing setup.',
        image: stockPhotos.bizTeam,
      },
      {
        id: 'copywriting',
        title: 'Website Content Writing',
        description: 'Clear, persuasive business copy written around customer decisions.',
        image: stockPhotos.restHero,
      },
      {
        id: 'rush',
        title: 'Rush Delivery',
        description: 'Priority turnaround ahead of standard queue, subject to availability.',
        image: stockPhotos.fitnessHero,
      },
    ],
  },

  whyUs: {
    headline: 'Why Aneesh Leads',
    subheading: 'Strategic design built around clarity, usability, and speed.',
    pillars: [
      {
        title: 'Custom website design',
        description:
          'Bespoke visual direction and photography tailored to your business category—never generic cookie-cutter layouts.',
      },
      {
        title: 'Conversion-focused structure',
        description:
          'Every page follows our Website Anatomy so visitors immediately understand your offer and how to contact you.',
      },
      {
        title: 'Mobile-first experience',
        description:
          'Designed and tested carefully on 360px–430px smartphones first so buttons, menus, and imagery feel effortless.',
      },
      {
        title: 'Three-day delivery',
        description:
          'A focused Discovery, Creation, and Delivery schedule gets your finished website ready within 3 days.',
      },
      {
        title: 'One strategy call',
        description:
          'Start with a dedicated consultation to align on business goals, positioning, and visual direction before design begins.',
      },
    ],
  },

  faqs: [
    {
      q: 'What is included in the ₹5,999 package?',
      a: 'The ₹5,999 Complete Website Design package includes complete custom website design and development, mobile-responsive layouts, our FREE Conversion-Focused Website Anatomy (worth ₹4,000), professionally structured sections, custom visual design, functional navigation, contact links, one strategy call, and three-day delivery.',
    },
    {
      q: 'Why is this a limited-time offer?',
      a: 'Our ₹5,999 pricing is an introductory limited-time launch offer designed to help ambitious businesses upgrade their online presence with strategic conversion architecture included free.',
    },
    {
      q: 'Is domain registration included?',
      a: 'No. Domain registration is excluded from the ₹5,999 package and is registered separately under your preferred domain registrar.',
    },
    {
      q: 'Is web hosting included?',
      a: 'No. Web hosting is excluded from the ₹5,999 package. We can advise on reliable hosting options during your Day 01 strategy call.',
    },
    {
      q: 'Is SEO included?',
      a: 'No. Basic SEO setup is excluded from the ₹5,999 package, though it can be added anytime as a separate paid add-on service.',
    },
    {
      q: 'Is e-commerce included?',
      a: 'No. E-commerce functionality (product catalogues, shopping carts, and online checkout) is excluded from the ₹5,999 package. Our E-commerce Demo is shown for demonstration purposes only and requires a separate quotation.',
    },
    {
      q: 'Can I request extra pages?',
      a: 'Yes. Extra Website Pages are available as a paid add-on service priced according to the number of pages and scope you require.',
    },
    {
      q: 'How does the FREE ₹4,000 Website Anatomy work?',
      a: 'Before visual design begins, we plan your page flow around six conversion stages—First Impression, Business Introduction, Services & Benefits, Trust-Building Elements, Strategic CTA Placement, and Enquiry Opportunities—so visitors naturally move toward contacting you.',
    },
    {
      q: 'How does three-day delivery work?',
      a: 'Day 01 covers your strategy call and Website Anatomy, Day 02 covers full design and responsive development, and Day 03 covers review, agreed corrections, testing, and delivery—provided required business content and approvals are shared on time.',
    },
    {
      q: 'How do paid add-ons work?',
      a: 'All nine add-on services (including Extra Pages, Online Appointment Booking, Basic SEO Setup, Content Writing, Client Portal, and E-commerce Integration) are billed separately based on your exact requirements.',
    },
  ],

  contactSection: {
    headline: "Let's Build Something That Moves Your Business Forward.",
    offerLabel: '₹5,999 LIMITED-TIME OFFER · FREE ₹4,000 WEBSITE ANATOMY INCLUDED',
    cta: 'Claim My Website',
    categories: [
      'Clinic / Healthcare',
      'Fitness / Gym / Coach',
      'Restaurant / Hospitality',
      'Business / Consultancy',
      'E-commerce (Separate Quote)',
      'Other Business',
    ],
  },
};
