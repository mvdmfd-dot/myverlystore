import { ArrowRight, Search, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AboutContactSection } from './components/AboutContactSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OrdersModal } from './components/OrdersModal';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { SafeImage } from './components/SafeImage';
import { Toast } from './components/Toast';
import { WhyVerlySection } from './components/WhyVerlySection';
import {
  MARQUEE_ITEMS,
  PROBLEM_CARDS,
  PRODUCTS,
  VALID_PROMO_CODE,
  VERLY_HERO_IMAGE,
} from './data/verlyCatalog';
import type {
  CartItem,
  CustomerOrder,
  Product,
  ProductCategory,
  ProductVariant,
  SkinProblem,
  SortOption,
} from './types';

const STORAGE_CART = 'verly_cart_v1';
const STORAGE_WISHLIST = 'verly_wishlist_v1';
const STORAGE_ORDERS = 'verly_orders_v1';
const STORAGE_PROMO = 'verly_promo_v1';

const CATEGORIES: ProductCategory[] = ['All', 'Facewash', 'Soap'];
const PROBLEMS: SkinProblem[] = ['All', 'Acne', 'Tan', 'Body Odour'];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function hydrateCart(): CartItem[] {
  const saved = readJson<CartItem[]>(STORAGE_CART, []);
  return saved
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      if (!product || !variant) return null;
      return {
        ...item,
        name: product.name,
        size: variant.size,
        variantLabel: variant.label,
        unitPrice: variant.price,
        image: product.image,
      };
    })
    .filter((entry): entry is CartItem => entry !== null);
}

export function App() {
  const [cart, setCart] = useState<CartItem[]>(hydrateCart);
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readJson(STORAGE_WISHLIST, [])
  );
  const [orders, setOrders] = useState<CustomerOrder[]>(() =>
    readJson(STORAGE_ORDERS, [])
  );
  const [promoCode, setPromoCode] = useState<string | null>(() =>
    readJson(STORAGE_PROMO, null)
  );

  // Filters
  const [category, setCategory] = useState<ProductCategory>('All');
  const [problem, setProblem] = useState<SkinProblem>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');

  // Overlays
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PROMO, JSON.stringify(promoCode));
  }, [promoCode]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (problem !== 'All' && p.problem !== problem) return false;
      if (q) {
        const hay = `${p.name} ${p.tagline} ${p.category} ${p.problem} ${p.shortDesc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.variants[0].price - b.variants[0].price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.variants[0].price - a.variants[0].price);
    }
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [category, problem, sortBy, searchQuery]);

  const handleAddToBag = (
    product: Product,
    variant: ProductVariant,
    quantity = 1
  ) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variant.id
      );
      if (idx > -1) {
        return prev.map((item, i) =>
          i === idx
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          name: product.name,
          category: product.category,
          variantLabel: variant.label,
          size: variant.size,
          unitPrice: variant.price,
          quantity,
          image: product.image,
        },
      ];
    });
    setToastMessage(`Added ${product.name} (${variant.size}) to bag`);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToBag(product, product.variants[0], 1);
  };

  const handleAddProblemFix = (productIds: string[], label: string) => {
    setCart((prev) => {
      const next = [...prev];
      for (const id of productIds) {
        const product = PRODUCTS.find((p) => p.id === id);
        if (!product) continue;
        const variant = product.variants[0];
        const idx = next.findIndex(
          (item) => item.productId === product.id && item.variantId === variant.id
        );
        if (idx > -1) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({
            productId: product.id,
            variantId: variant.id,
            name: product.name,
            category: product.category,
            variantLabel: variant.label,
            size: variant.size,
            unitPrice: variant.price,
            quantity: 1,
            image: product.image,
          });
        }
      }
      return next;
    });
    setBagOpen(true);
    setToastMessage(`Added ${label} fix to bag`);
  };

  const handleUpdateQuantity = (
    productId: string,
    variantId: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const product = PRODUCTS.find((p) => p.id === productId);
      setToastMessage(
        exists
          ? `Removed ${product?.name ?? 'item'} from saved`
          : `Saved ${product?.name ?? 'item'}`
      );
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const handleApplyPromo = (code: string) => {
    if (code === VALID_PROMO_CODE) {
      setPromoCode(code);
      setToastMessage(`Promo code ${code} applied (15% off)`);
      return true;
    }
    return false;
  };

  const handleOrderComplete = (order: CustomerOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setPromoCode(null);
  };

  const selectProblemAndScroll = (p: SkinProblem) => {
    setProblem(p);
    setCategory('All');
    const el = document.getElementById('shop');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF5EE] text-[#0A0A0A]">
      <Header
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onOpenOrders={() => setOrdersOpen(true)}
      />

      <main className="flex-1">
        {/* ================= HERO ================= */}
        <section className="relative bg-[#6B3F26] border-b-2 border-[#0A0A0A] overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-12 items-stretch">
              <div className="flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-wide text-[#FAF5EE]/90 mb-4">
                  Simple Care. Real Beauty.
                </p>

                <h1
                  style={{ fontFamily: 'var(--font-heading)' }}
                  className="text-[clamp(2.8rem,6.5vw,5.25rem)] leading-[0.95] tracking-tight text-[#0A0A0A]"
                >
                  <span className="block">GOOD SKIN,</span>
                  <span className="block text-[#FAF5EE] mt-1">ZERO DRAMA.</span>
                </h1>

                <p className="mt-6 max-w-md text-base sm:text-lg leading-relaxed text-[#FAF5EE]/90">
                  Facewashes and soaps that take on acne, tan and body odour — for every
                  age, every skin, every day.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#shop"
                    className="px-6 py-3.5 text-sm font-bold bg-[#0A0A0A] text-[#FAF5EE] hover:bg-[#FAF5EE] hover:text-[#0A0A0A] border-2 border-[#0A0A0A] transition-colors rounded-md inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    Shop the range
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#why"
                    className="px-6 py-3.5 text-sm font-bold bg-[#FAF5EE] text-[#0A0A0A] hover:bg-[#E5D4BA] border-2 border-[#0A0A0A] transition-colors rounded-md whitespace-nowrap"
                  >
                    Why Verly?
                  </a>
                </div>
              </div>

              <div className="bg-[#FAF5EE] border-2 border-[#0A0A0A] rounded-2xl overflow-hidden shadow-lg">
                <SafeImage
                  src={VERLY_HERO_IMAGE}
                  alt="Full VERLI skincare collection featuring Fragrance Soap in the foreground with Anti Acne and Detan face washes and soaps behind"
                  fallbackLabel="VERLI Skincare Collection"
                  objectPosition="center center"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>
            </div>

            {/* 3-Column Trust Row matching GoDaddy Airo */}
            <div className="mt-10 pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm font-semibold text-[#FAF5EE]">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-[#E5D4BA] shrink-0" />
                <span>Ships across India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#E5D4BA] shrink-0" />
                <span>Made for Indian skin</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#E5D4BA] shrink-0" />
                <span>All ages, all skin types</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}
        <div
          className="overflow-hidden bg-[#0A0A0A] text-[#FAF5EE] border-b-2 border-[#0A0A0A] py-3.5"
          aria-hidden="true"
        >
          <div className="verly-marquee-track flex w-max items-center gap-10">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
              (word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  style={{ fontFamily: 'var(--font-heading)' }}
                  className="text-sm sm:text-base tracking-wider whitespace-nowrap flex items-center gap-10"
                >
                  <span>{word}</span>
                  <span className="text-[#C88B63]">·</span>
                </span>
              )
            )}
          </div>
        </div>

        {/* ================= PROBLEMS ================= */}
        <section id="problems" className="py-20 sm:py-24 bg-[#FCFAF8] border-b-2 border-[#0A0A0A]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="mb-10">
              <h2
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.05]"
              >
                Got a skin problem?{' '}
                <span className="text-[#6B3F26]">We&apos;ve got a fix.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#6E4F26] mt-3 max-w-xl">
                Three everyday skin problems. Five focused products. Pick your concern to
                shop or add the matched fix straight to your bag.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROBLEM_CARDS.map((card) => (
                <article
                  key={card.id}
                  className={`${card.bgClass} rounded-2xl border-2 border-[#0A0A0A] overflow-hidden flex flex-col`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b-2 border-[#0A0A0A] bg-[#FAF5EE]">
                    <SafeImage
                      src={card.image}
                      alt={card.imageAlt}
                      fallbackLabel={card.title}
                      objectPosition="center top"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                    <div>
                      <p
                        style={{ fontFamily: 'var(--font-heading)' }}
                        className="text-2xl sm:text-3xl tracking-tight"
                      >
                        {card.label}
                      </p>
                      <p className="text-xs font-mono text-white/85 mt-2">
                        Fix: {card.fix}
                      </p>
                      <p className="text-sm text-white/90 leading-relaxed mt-3.5">
                        {card.intro}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => handleAddProblemFix(card.productIds, card.label)}
                        className="px-4 py-2 text-xs font-bold bg-[#FAF5EE] text-[#0A0A0A] border-2 border-[#0A0A0A] hover:bg-[#E5D4BA] transition-colors rounded-md cursor-pointer"
                      >
                        Add Fix to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => selectProblemAndScroll(card.id)}
                        className="px-3.5 py-2 text-xs font-semibold text-white border border-white/50 hover:bg-white/10 transition-colors rounded-md cursor-pointer"
                      >
                        View Products
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SHOP / THE LINE-UP ================= */}
        <section id="shop" className="py-20 sm:py-24 bg-[#FAF5EE]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b-2 border-[#0A0A0A]">
              <div>
                <h2
                  style={{ fontFamily: 'var(--font-heading)' }}
                  className="text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A]"
                >
                  The line-up
                </h2>
                <p className="text-sm sm:text-base text-[#6E4F26] mt-2">
                  Five products. Three problems. Zero fuss.
                </p>
              </div>
              <p className="font-mono text-xs text-[#6E4F26] tabular-nums">
                Showing {filteredProducts.length} of {PRODUCTS.length} products
              </p>
            </div>

            {/* Interactive Filters */}
            <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {/* Category Tabs */}
                <div
                  className="flex items-center gap-1 p-1 bg-[#E5D4BA]/45 border border-[#0A0A0A]/20 rounded-md"
                  role="group"
                  aria-label="Filter by product type"
                >
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                        category === cat
                          ? 'bg-[#0A0A0A] text-[#FAF5EE]'
                          : 'text-[#0A0A0A] hover:bg-[#FAF5EE]/60'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Problem Tabs */}
                <div
                  className="flex items-center gap-1 p-1 bg-[#E5D4BA]/45 border border-[#0A0A0A]/20 rounded-md overflow-x-auto"
                  role="group"
                  aria-label="Filter by skin problem"
                >
                  {PROBLEMS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setProblem(p)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                        problem === p
                          ? 'bg-[#6B3F26] text-white'
                          : 'text-[#0A0A0A] hover:bg-[#FAF5EE]/60'
                      }`}
                    >
                      {p === 'All' ? 'All Concerns' : p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="relative sm:w-52">
                  <Search className="w-3.5 h-3.5 text-[#6E4F26] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search VERLY..."
                    aria-label="Search products"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-[#FCFAF8] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md"
                  />
                </div>
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-2 text-xs font-medium bg-[#FCFAF8] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="p-12 text-center bg-[#FCFAF8] border-2 border-[#0A0A0A] rounded-2xl">
                <p className="text-sm font-bold text-[#0A0A0A]">
                  No products match those filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('All');
                    setProblem('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-5 py-2 text-xs font-semibold bg-[#6B3F26] text-white border-2 border-[#0A0A0A] rounded-md cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onSelect={setSelectedProduct}
                    onQuickAdd={handleQuickAdd}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ================= WHY VERLY ================= */}
        <WhyVerlySection />

        {/* ================= ABOUT & CONTACT ================= */}
        <AboutContactSection />

        {/* ================= CLOSING CTA ================= */}
        <section className="py-16 sm:py-20 bg-[#6B3F26] text-[#FAF5EE] border-t-2 border-[#0A0A0A]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-3xl sm:text-4xl lg:text-5xl leading-[1.02]"
              >
                <span className="block text-[#0A0A0A]">YOUR SKIN CALLED.</span>
                <span className="block text-[#FAF5EE]">IT WANTS VERLY.</span>
              </h2>
              <p className="text-sm text-[#FAF5EE]/85 mt-2">
                Ships across India · Use code VERLY15 for 15% off
              </p>
            </div>
            <a
              href="#shop"
              className="px-7 py-4 text-sm font-bold bg-[#FAF5EE] text-[#0A0A0A] border-2 border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF5EE] transition-colors rounded-md inline-flex items-center gap-2 whitespace-nowrap w-fit"
            >
              Shop the range
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      <Footer onOpenOrders={() => setOrdersOpen(true)} />

      {/* Overlays */}
      <ProductModal
        product={selectedProduct}
        isWishlisted={
          selectedProduct ? wishlist.includes(selectedProduct.id) : false
        }
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        open={bagOpen}
        items={cart}
        promoCode={promoCode}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onApplyPromo={handleApplyPromo}
        onClearPromo={() => setPromoCode(null)}
        onCheckout={() => {
          setBagOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        promoCode={promoCode}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={handleOrderComplete}
      />

      <OrdersModal
        open={ordersOpen}
        orders={orders}
        onClose={() => setOrdersOpen(false)}
      />

      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
