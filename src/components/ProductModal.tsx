import { Check, Heart, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Product, ProductVariant } from '../types';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToBag: (product: Product, variant: ProductVariant, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
}

type DetailTab = 'how' | 'inside' | 'routine';

export function ProductModal({
  product,
  isWishlisted,
  onClose,
  onAddToBag,
  onToggleWishlist,
}: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('how');

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0].id);
      setQuantity(1);
      setActiveTab('how');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const tabs: { id: DetailTab; label: string }[] = [
    { id: 'how', label: 'How it works' },
    { id: 'inside', label: "What's inside" },
    { id: 'routine', label: 'How to use' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-[#0A0A0A]/60 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1000px] max-h-[100dvh] sm:max-h-[90vh] bg-[#FAF5EE] overflow-y-auto border-2 border-[#0A0A0A] sm:rounded-2xl shadow-2xl animate-modal-rise"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="sticky top-4 float-right mr-4 z-10 w-10 h-10 bg-[#FAF5EE] border-2 border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#E5D4BA] flex items-center justify-center rounded-md cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Product Photo */}
          <div className="lg:col-span-6 bg-[#FCFAF8] lg:border-r-2 border-b-2 lg:border-b-0 border-[#0A0A0A] flex flex-col justify-between">
            <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 w-full overflow-hidden">
              <SafeImage
                src={product.image}
                alt={product.imageAlt}
                fallbackLabel={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-6 py-4 border-t border-[#E5D4BA] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E4F26] font-medium">
              <span>Made for Indian skin</span>
              <span>All ages, all skin types</span>
              <span>Ships across India</span>
            </div>
          </div>

          {/* Right: Purchase Module */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col">
            <div className="text-xs font-medium text-[#6E4F26]">
              {product.category}
              <span aria-hidden="true" className="mx-1.5">·</span>
              Targets {product.problem}
            </div>

            <h2
              id="pdp-title"
              style={{ fontFamily: 'var(--font-heading)' }}
              className="text-2xl sm:text-3xl text-[#0A0A0A] leading-tight mt-2"
            >
              {product.name}
            </h2>

            <p className="text-sm font-medium text-[#6B3F26] mt-1">{product.tagline}</p>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-mono text-2xl font-medium text-[#0A0A0A] tabular-nums">
                ₹{activeVariant.price}
              </span>
              <span className="text-xs font-mono text-[#6E4F26]">
                {activeVariant.size} · Incl. taxes
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#0A0A0A]/80 mt-4">
              {product.shortDesc}
            </p>

            {/* Pack / Size Selector */}
            <div className="mt-6">
              <span className="block text-xs font-semibold text-[#0A0A0A] mb-2">
                Choose Pack
              </span>
              <div className="grid grid-cols-2 gap-3">
                {product.variants.map((variant) => {
                  const selected = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`p-3 text-left border-2 transition-colors rounded-lg cursor-pointer ${
                        selected
                          ? 'border-[#0A0A0A] bg-[#E5D4BA]/45'
                          : 'border-[#E5D4BA] bg-[#FCFAF8] hover:border-[#0A0A0A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#0A0A0A]">
                          {variant.label}
                        </span>
                        <span className="font-mono text-xs font-medium text-[#0A0A0A] tabular-nums">
                          ₹{variant.price}
                        </span>
                      </div>
                      <span className="block text-[11px] font-mono text-[#6E4F26] mt-1">
                        {variant.size}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Buy */}
            <div className="mt-6 flex items-stretch gap-3">
              <div className="flex items-center border-2 border-[#0A0A0A] bg-[#FCFAF8] rounded-md">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 h-11 text-[#0A0A0A] hover:bg-[#E5D4BA]/40 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center font-mono text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="px-3 h-11 text-[#0A0A0A] hover:bg-[#E5D4BA]/40 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToBag(product, activeVariant, quantity);
                  onClose();
                }}
                className="flex-1 px-5 h-11 bg-[#6B3F26] text-white border-2 border-[#0A0A0A] text-sm font-semibold hover:bg-[#57321D] transition-colors rounded-md whitespace-nowrap cursor-pointer tabular-nums"
              >
                Add to Bag — ₹{activeVariant.price * quantity}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from saved' : 'Save product'}
                className="w-11 h-11 border-2 border-[#0A0A0A] bg-[#FCFAF8] hover:bg-[#E5D4BA]/40 flex items-center justify-center rounded-md shrink-0 cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-[#6B3F26] text-[#6B3F26]' : 'text-[#0A0A0A]'
                  }`}
                />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6E4F26]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#6B3F26]" />
                Free shipping over ₹599
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#6B3F26]" />
                No hidden charges
              </span>
            </div>

            {/* Tabs */}
            <div className="mt-7 border-t border-[#E5D4BA] pt-4">
              <div className="flex items-center gap-5 border-b border-[#E5D4BA]" role="tablist">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-2.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'border-[#6B3F26] text-[#0A0A0A]'
                        : 'border-transparent text-[#6E4F26] hover:text-[#0A0A0A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="pt-4 text-sm text-[#0A0A0A]/85 leading-relaxed min-h-[100px]">
                {activeTab === 'how' && (
                  <div className="space-y-2.5">
                    <p>{product.howItWorks}</p>
                    <p className="text-xs text-[#6E4F26]">
                      <span className="font-semibold text-[#0A0A0A]">Best for: </span>
                      {product.bestFor}
                    </p>
                  </div>
                )}

                {activeTab === 'inside' && (
                  <ul className="space-y-2">
                    {product.keyBenefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-[#6B3F26] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'routine' && <p>{product.usage}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
