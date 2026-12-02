import React, { useState } from 'react';
import { Clock, MapPin, UtensilsCrossed } from 'lucide-react';
import { stockPhotos } from '../config/stockPhotos';

export type RestaurantPage = 'home' | 'menu' | 'about' | 'contact';

interface RestaurantDemoProps {
  activePage: RestaurantPage;
  onChangePage: (page: RestaurantPage) => void;
}

const MENU_ITEMS = {
  Starters: [
    { name: 'Charred Herb Flatbread', price: '₹360', desc: 'Wood-fired blistered dough, rosemary oil, sea salt.', img: stockPhotos.restDish3 },
    { name: 'Smoked Pepper Skewers', price: '₹440', desc: 'Roasted spice glaze with whipped herb yogurt.', img: stockPhotos.restDish2 },
  ],
  Mains: [
    { name: 'Ember-Roasted Platter', price: '₹780', desc: 'Slow-seared mains finished over glowing oak charcoal.', img: stockPhotos.restDish1 },
    { name: 'Artisanal Flame Pizza', price: '₹640', desc: 'San Marzano tomato base, fresh mozzarella, basil oil.', img: stockPhotos.restDish3 },
  ],
  Desserts: [
    { name: 'Warm Dark Chocolate Tart', price: '₹410', desc: 'Flaky cocoa shell, salted caramel, vanilla cream.', img: stockPhotos.restDish2 },
    { name: 'Saffron Baked Cheesecake', price: '₹430', desc: 'Toasted pistachio crumble & citrus compote.', img: stockPhotos.restDish1 },
  ],
};

export const RestaurantDemo: React.FC<RestaurantDemoProps> = ({ activePage, onChangePage }) => {
  const [course, setCourse] = useState<'Starters' | 'Mains' | 'Desserts'>('Starters');
  const [guestName, setGuestName] = useState('');
  const [guests, setGuests] = useState('2 Guests');
  const [reserved, setReserved] = useState(false);

  return (
    <div className="bg-[#15120F] text-[#F8F4EE] min-h-screen">
      {/* Restaurant Nav */}
      <div className="border-b border-white/10 bg-[#1B1713]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onChangePage('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center">
              <UtensilsCrossed className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <div className="font-display font-bold text-base">Saffron &amp; Stone</div>
              <div className="text-[11px] text-stone-400">Demo Business · Restaurant</div>
            </div>
          </button>

          <nav aria-label="Restaurant Demo Pages" className="flex items-center gap-1.5">
            {(['home', 'menu', 'about', 'contact'] as RestaurantPage[]).map((pg) => (
              <button
                key={pg}
                type="button"
                onClick={() => {
                  onChangePage(pg);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold capitalize transition-colors ${
                  activePage === pg
                    ? 'bg-amber-600 text-white'
                    : 'text-stone-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {pg}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => onChangePage('contact')}
            className="hidden sm:inline-flex px-4 py-2 rounded-full bg-amber-600 hover:bg-amber-500 text-xs font-semibold text-white"
          >
            Reserve Table
          </button>
        </div>
      </div>

      {/* PAGE 1: HOME */}
      {activePage === 'home' && (
        <div className="pb-16 space-y-14">
          <section className="relative h-[440px] sm:h-[520px] overflow-hidden">
            <img
              src={stockPhotos.restHero}
              alt="Warm ambient restaurant dining room"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#15120F] via-[#15120F]/60 to-black/35 flex items-center">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full space-y-5">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                  Wood-Fired Kitchen · Demo Concept
                </span>
                <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl max-w-2xl leading-tight">
                  Crafted Plates, Warm Evenings, Open Kitchen.
                </h1>
                <p className="text-sm sm:text-base text-stone-200 max-w-xl">
                  Seasonal dishes cooked over live embers, handmade breads, and unhurried dining hospitality.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onChangePage('menu')}
                    className="px-6 py-3 rounded-full bg-amber-600 hover:bg-amber-500 text-sm font-semibold text-white"
                  >
                    Explore Menu
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangePage('contact')}
                    className="px-6 py-3 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-sm font-semibold text-white"
                  >
                    Reserve Table
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-2xl sm:text-3xl">Signature Dishes</h2>
              <button
                type="button"
                onClick={() => onChangePage('menu')}
                className="text-xs sm:text-sm font-semibold text-amber-400 hover:underline"
              >
                Full Menu →
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Ember-Roasted Platter', img: stockPhotos.restDish1, price: '₹780' },
                { title: 'Smoked Pepper Skewers', img: stockPhotos.restDish2, price: '₹440' },
                { title: 'Artisanal Flame Pizza', img: stockPhotos.restDish3, price: '₹640' },
              ].map((dish) => (
                <div key={dish.title} className="rounded-3xl bg-[#1E1914] border border-white/10 overflow-hidden">
                  <img src={dish.img} alt={dish.title} className="h-48 w-full object-cover" loading="lazy" />
                  <div className="p-5 flex items-center justify-between">
                    <div className="font-semibold text-base">{dish.title}</div>
                    <div className="text-sm font-bold text-amber-400">{dish.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* PAGE 2: MENU */}
      {activePage === 'menu' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Seasonal Selection
              </span>
              <h1 className="font-display font-bold text-3xl sm:text-4xl mt-1">Our Menu</h1>
            </div>

            <div className="flex gap-2">
              {(['Starters', 'Mains', 'Desserts'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCourse(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold ${
                    course === tab ? 'bg-amber-600 text-white' : 'bg-white/10 text-stone-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MENU_ITEMS[course].map((item) => (
              <div
                key={item.name}
                className="rounded-3xl bg-[#1E1914] border border-white/10 overflow-hidden grid grid-cols-1 sm:grid-cols-5"
              >
                <img src={item.img} alt={item.name} className="sm:col-span-2 h-44 sm:h-full w-full object-cover" />
                <div className="sm:col-span-3 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-semibold text-lg">{item.name}</h2>
                      <span className="text-sm font-bold text-amber-400">{item.price}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-stone-300 mt-2">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onChangePage('contact')}
                    className="mt-4 self-start text-xs font-semibold text-amber-400 hover:underline"
                  >
                    Reserve a Table →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PAGE 3: ABOUT */}
      {activePage === 'about' && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Restaurant Story &amp; Philosophy
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl">
              Honest Ingredients Over Live Wood Embers.
            </h1>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              Saffron &amp; Stone Kitchen is built around unhurried evenings, handmade doughs, and locally sourced seasonal produce—framed inside a warm, welcoming dining room.
            </p>
          </div>
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-white/10 aspect-[16/10]">
            <img
              src={stockPhotos.restHero}
              alt="Restaurant dining interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* PAGE 4: CONTACT */}
      {activePage === 'contact' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Location &amp; Hours (Demo)
            </span>
            <h1 className="font-display font-bold text-3xl">Reserve Your Table</h1>
            <div className="rounded-2xl bg-[#1E1914] border border-white/10 p-5 space-y-3 text-xs sm:text-sm text-stone-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" /> Road No. 45, Jubilee Hills (Demo)
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" /> Daily · 12:00 PM – 11:30 PM
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-[#1E1914] border border-amber-500/25 p-6 sm:p-8">
            {reserved ? (
              <div className="p-4 rounded-xl bg-amber-600/20 border border-amber-500/40 text-sm text-amber-100">
                Demo table request noted for <strong>{guestName}</strong> ({guests}).
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (guestName.trim()) setReserved(true);
                }}
                className="space-y-4"
              >
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Guest full name"
                  className="w-full px-4 py-3 rounded-xl bg-[#120F0C] border border-white/15 text-sm text-white"
                />
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#120F0C] border border-white/15 text-sm text-white"
                >
                  <option value="2 Guests">2 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="6+ Group Table">6+ Group Table</option>
                </select>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-amber-600 hover:bg-amber-500 text-sm font-semibold text-white"
                >
                  Request Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
