import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_DISCOUNT_RATE,
  STANDARD_SHIPPING_FEE,
  VALID_PROMO_CODE,
} from '../data/verlyCatalog';
import type { CartItem } from '../types';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  promoCode: string | null;
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onApplyPromo: (code: string) => boolean;
  onClearPromo: () => void;
  onCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  promoCode,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onClearPromo,
  onCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discount =
    promoCode === VALID_PROMO_CODE ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
  const discountedSubtotal = subtotal - discount;
  const shipping =
    items.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const total = discountedSubtotal + shipping;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal
  );
  const progressPercent = Math.min(
    100,
    (discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) return;
    const ok = onApplyPromo(cleaned);
    if (ok) {
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError(`Try ${VALID_PROMO_CODE} for 15% off your order.`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0A0A0A]/50 backdrop-blur-[1px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-[440px] h-full bg-[#FAF5EE] border-l-2 border-[#0A0A0A] flex flex-col animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b-2 border-[#0A0A0A] flex items-center justify-between">
          <div>
            <h2
              style={{ fontFamily: 'var(--font-heading)' }}
              className="text-xl text-[#0A0A0A]"
            >
              Your Bag
            </h2>
            <p className="text-xs text-[#6E4F26] tabular-nums">
              {items.reduce((sum, i) => sum + i.quantity, 0)} item(s) · Ships across India
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 flex items-center justify-center border-2 border-[#0A0A0A] bg-[#FCFAF8] hover:bg-[#E5D4BA] rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {items.length > 0 && (
          <div className="px-6 py-3 bg-[#E5D4BA]/45 border-b border-[#E5D4BA]">
            <p className="text-xs font-medium text-[#0A0A0A] tabular-nums">
              {remainingForFreeShipping === 0
                ? 'Unlocked: Free door-to-door shipping across India!'
                : `Add ₹${remainingForFreeShipping} more for free shipping across India.`}
            </p>
            <div className="w-full h-1.5 bg-[#FCFAF8] border border-[#0A0A0A]/20 mt-2 overflow-hidden rounded-full">
              <div
                className="h-full bg-[#6B3F26] transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${progressPercent / 100})` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-8 h-8 stroke-[1.5] text-[#6B3F26] mb-3" />
              <p className="text-sm font-bold text-[#0A0A0A]">Your bag is empty</p>
              <p className="text-xs text-[#6E4F26] mt-1 max-w-[240px]">
                Pick your problem — acne, tan or body odour — and add your daily wash or bar.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 text-xs font-semibold bg-[#6B3F26] text-white border-2 border-[#0A0A0A] hover:bg-[#57321D] rounded-md cursor-pointer"
              >
                Shop the Range
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5D4BA]">
              {items.map((item) => (
                <li key={`${item.productId}-${item.variantId}`} className="py-4 flex gap-4">
                  <div className="w-20 h-20 shrink-0 bg-[#FCFAF8] border-2 border-[#0A0A0A] rounded-lg overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#0A0A0A] leading-snug">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.variantId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#6E4F26] hover:text-[#0A0A0A] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-[#6E4F26] mt-0.5">
                      {item.variantLabel} · {item.size}
                    </p>
                    <div className="mt-auto pt-3 flex items-center justify-between">
                      <div className="flex items-center border-2 border-[#0A0A0A] bg-[#FCFAF8] rounded-md">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.variantId, -1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#E5D4BA]/40 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.variantId, 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#E5D4BA]/40 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-medium text-[#0A0A0A] tabular-nums">
                        ₹{item.unitPrice * item.quantity}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t-2 border-[#0A0A0A] bg-[#FCFAF8] space-y-4">
            {promoCode ? (
              <div className="flex items-center justify-between text-xs py-2 px-3 bg-[#E5D4BA]/50 text-[#0A0A0A] border border-[#0A0A0A]/30 rounded-md">
                <span className="font-mono font-medium">
                  {promoCode} applied (15% off)
                </span>
                <button
                  type="button"
                  onClick={onClearPromo}
                  className="underline font-semibold cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handlePromoSubmit} className="space-y-1.5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      setPromoError('');
                    }}
                    placeholder="Promo code (e.g. VERLY15)"
                    className="flex-1 px-3 py-2 text-xs bg-[#FAF5EE] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md text-[#0A0A0A]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold border-2 border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors rounded-md cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-[11px] text-red-700">{promoError}</p>}
              </form>
            )}

            <dl className="space-y-1.5 text-xs text-[#6E4F26]">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-mono text-[#0A0A0A] tabular-nums">₹{subtotal}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#6B3F26] font-medium">
                  <dt>Discount ({promoCode})</dt>
                  <dd className="font-mono tabular-nums">−₹{discount}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt>India Shipping</dt>
                <dd className="font-mono text-[#0A0A0A] tabular-nums">
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </dd>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-[#E5D4BA] text-sm font-bold text-[#0A0A0A]">
                <dt>Total</dt>
                <dd className="font-mono tabular-nums">₹{total}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full py-3 text-sm font-semibold bg-[#6B3F26] text-white border-2 border-[#0A0A0A] hover:bg-[#57321D] transition-colors rounded-md cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
