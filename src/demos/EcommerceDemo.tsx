import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag } from 'lucide-react';
import { stockPhotos } from '../config/stockPhotos';

export type EcommercePage = 'home' | 'shop' | 'product' | 'cart';

interface EcommerceDemoProps {
  activePage: EcommercePage;
  onChangePage: (page: EcommercePage) => void;
}

interface Product {
  id: string;
  name: string;
  category: 'Lighting' | 'Everyday' | 'Workspace' | 'Carry';
  price: number;
  detail: string;
  img: string;
  options: string[];
}

const PRODUCTS: Product[] = [
  {
    id: 'lamp',
    name: 'Minimal Matte Desk Lamp',
    category: 'Lighting',
    price: 3499,
    detail: 'Anodized aluminium frame with warm dimmable LED diffuser and touch brightness memory.',
    img: stockPhotos.ecomLamp,
    options: ['Matte Charcoal', 'Brushed Silver'],
  },
  {
    id: 'bottle',
    name: 'Insulated Steel Flask 750ml',
    category: 'Everyday',
    price: 1299,
    detail: 'Double-wall vacuum insulated stainless steel body in powder-coated slate finish.',
    img: stockPhotos.ecomBottle,
    options: ['Slate Black', 'Arctic Mist'],
  },
  {
    id: 'stand',
    name: 'Precision Aluminium Laptop Stand',
    category: 'Workspace',
    price: 2199,
    detail: 'CNC-milled angled elevation with silicone grip pads and cable channel.',
    img: stockPhotos.ecomStand,
    options: ['Space Grey', 'Natural Alloy'],
  },
  {
    id: 'pack',
    name: 'Structured Travel Daypack',
    category: 'Carry',
    price: 4299,
    detail: 'Weather-resistant woven shell with padded 16-inch laptop compartment.',
    img: stockPhotos.ecomBag,
    options: ['Obsidian', 'Ash Grey'],
  },
];

export const EcommerceDemo: React.FC<EcommerceDemoProps> = ({ activePage, onChangePage }) => {
  const [filterCat, setFilterCat] = useState<'All' | Product['category']>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'low-high' | 'high-low'>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [selectedOption, setSelectedOption] = useState<string>(PRODUCTS[0].options[0]);
  const [cart, setCart] = useState<{ product: Product; option: string; qty: number }[]>([
    { product: PRODUCTS[0], option: PRODUCTS[0].options[0], qty: 1 },
  ]);
  const [checkoutDone, setCheckoutDone] = useState(false);

  const filteredProducts = useMemo(() => {
    const base =
      filterCat === 'All' ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === filterCat);
    if (sortBy === 'low-high') base.sort((a, b) => a.price - b.price);
    if (sortBy === 'high-low') base.sort((a, b) => b.price - a.price);
    return base;
  }, [filterCat, sortBy]);

  const openProduct = (p: Product) => {
    setSelectedProduct(p);
    setSelectedOption(p.options[0]);
    onChangePage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (p: Product, option: string) => {
    setCheckoutDone(false);
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === p.id && i.option === option);
      if (idx > -1) {
        return prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { product: p, option, qty: 1 }];
    });
    onChangePage('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateQty = (id: string, option: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id && item.option === option
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const totalItems = cart.reduce((acc, i) => acc + i.qty, 0);
  const subtotal = cart.reduce((acc, i) => acc + i.product.price * i.qty, 0);

  return (
    <div className="bg-[#F8FAFC] text-slate-900 min-h-screen">
      {/* Storefront Nav */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onChangePage('home')}
            className="text-left"
          >
            <div className="font-display font-bold text-base">KANSO STUDIO</div>
            <div className="text-[11px] text-slate-500">
              Demo Only · Requires Separate E-Commerce Quote
            </div>
          </button>

          <nav aria-label="E-commerce Demo Pages" className="flex items-center gap-1.5">
            {(
              [
                ['home', 'Home'],
                ['shop', 'Shop'],
                ['product', 'Product Details'],
                ['cart', `Cart (${totalItems})`],
              ] as [EcommercePage, string][]
            ).map(([pg, label]) => (
              <button
                key={pg}
                type="button"
                onClick={() => {
                  onChangePage(pg);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                  activePage === pg
                    ? 'bg-[#0A0B0F] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* PAGE 1: HOME */}
      {activePage === 'home' && (
        <div className="pb-16 space-y-12">
          <section className="relative h-[400px] sm:h-[480px] overflow-hidden">
            <img
              src={stockPhotos.ecomHero}
              alt="Minimalist lifestyle store interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0B0F]/85 via-[#0A0B0F]/45 to-transparent flex items-center">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full text-white space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/25 border border-amber-400/40 text-xs font-semibold text-amber-200">
                  Portfolio Demo Only · Separate Custom Quote
                </span>
                <h1 className="font-display font-bold text-3xl sm:text-5xl max-w-xl leading-tight">
                  Functional Objects for Focused Everyday Living.
                </h1>
                <button
                  type="button"
                  onClick={() => onChangePage('shop')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] text-white text-sm font-semibold"
                >
                  <span>Browse Shop</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>

          <section className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display font-bold text-2xl mb-5">Featured Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PRODUCTS.map((p) => (
                <div
                  key={p.id}
                  onClick={() => openProduct(p)}
                  className="cursor-pointer rounded-2xl bg-white border border-slate-200 overflow-hidden hover:shadow-md transition-all"
                >
                  <img src={p.img} alt={p.name} className="h-44 w-full object-cover" loading="lazy" />
                  <div className="p-4">
                    <div className="text-[11px] font-semibold text-[#2563EB]">{p.category}</div>
                    <div className="font-semibold text-sm mt-0.5">{p.name}</div>
                    <div className="font-bold text-base mt-2">₹{p.price.toLocaleString('en-IN')}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* PAGE 2: SHOP */}
      {activePage === 'shop' && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-display font-bold text-3xl">Shop Catalogue</h1>
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Lighting', 'Everyday', 'Workspace', 'Carry'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCat(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${
                    filterCat === cat
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white border border-slate-200 text-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium"
              >
                <option value="featured">Sort: Featured</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between"
              >
                <div onClick={() => openProduct(p)} className="cursor-pointer">
                  <img src={p.img} alt={p.name} className="h-48 w-full object-cover" loading="lazy" />
                  <div className="p-4">
                    <div className="text-[11px] font-semibold text-[#2563EB]">{p.category}</div>
                    <h2 className="font-semibold text-base mt-0.5">{p.name}</h2>
                    <p className="text-xs text-slate-600 mt-1">{p.detail}</p>
                  </div>
                </div>
                <div className="px-4 pb-4 flex items-center justify-between">
                  <span className="font-bold text-base">₹{p.price.toLocaleString('en-IN')}</span>
                  <button
                    type="button"
                    onClick={() => openProduct(p)}
                    className="px-3.5 py-2 rounded-full bg-[#0A0B0F] text-white text-xs font-semibold"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PAGE 3: PRODUCT DETAILS */}
      {activePage === 'product' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 rounded-3xl overflow-hidden border border-slate-200 bg-white aspect-square">
            <img
              src={selectedProduct.img}
              alt={selectedProduct.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              {selectedProduct.category}
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl">{selectedProduct.name}</h1>
            <div className="font-display font-bold text-3xl">
              ₹{selectedProduct.price.toLocaleString('en-IN')}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{selectedProduct.detail}</p>

            <div>
              <div className="text-xs font-semibold text-slate-700 mb-2">Finish Option</div>
              <div className="flex flex-wrap gap-2">
                {selectedProduct.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedOption(opt)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border ${
                      selectedOption === opt
                        ? 'bg-[#0A0B0F] border-[#0A0B0F] text-white'
                        : 'bg-white border-slate-300 text-slate-700'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => addToCart(selectedProduct, selectedOption)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
              <button
                type="button"
                onClick={() => onChangePage('shop')}
                className="px-6 py-3.5 rounded-full bg-white border border-slate-300 text-sm font-semibold text-slate-700"
              >
                Back to Shop
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAGE 4: CART */}
      {activePage === 'cart' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
          <h1 className="font-display font-bold text-3xl">Shopping Cart Demo</h1>

          {checkoutDone ? (
            <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#2563EB] mx-auto" />
              <h2 className="font-display font-bold text-2xl">Checkout Demonstration Complete</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                This flow demonstrates how full e-commerce storefronts built by ANEESH LEADS operate. E-commerce projects are quoted separately from the ₹5,999 website package.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckoutDone(false);
                  onChangePage('shop');
                }}
                className="px-6 py-3 rounded-full bg-[#2563EB] text-white text-xs font-semibold"
              >
                Continue Exploring Shop
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-3">
              <p className="text-sm text-slate-600">Your demo cart is empty.</p>
              <button
                type="button"
                onClick={() => onChangePage('shop')}
                className="px-5 py-2.5 rounded-full bg-[#2563EB] text-white text-xs font-semibold"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-3">
                {cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.option}`}
                    className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={item.product.img}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold text-sm truncate">{item.product.name}</div>
                        <div className="text-xs text-slate-500">
                          {item.option} · ₹{item.product.price.toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.product.name}`}
                        onClick={() => updateQty(item.product.id, item.option, -1)}
                        className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-bold w-5 text-center">{item.qty}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.product.name}`}
                        onClick={() => updateQty(item.product.id, item.option, 1)}
                        className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-4 rounded-3xl bg-white border border-slate-200 p-6 h-fit space-y-4">
                <h2 className="font-display font-bold text-lg">Order Summary</h2>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Subtotal ({totalItems} items)</span>
                  <span className="font-bold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setCheckoutDone(true)}
                  className="w-full py-3.5 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold"
                >
                  Proceed to Demo Checkout
                </button>
                <p className="text-[11px] text-slate-500">
                  Interactive cart demo only. E-commerce requires a custom quote.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
