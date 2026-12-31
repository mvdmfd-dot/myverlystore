import { Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  FREE_SHIPPING_THRESHOLD,
  INDIAN_STATES,
  PROMO_DISCOUNT_RATE,
  STANDARD_SHIPPING_FEE,
  VALID_PROMO_CODE,
} from '../data/verlyCatalog';
import type { CartItem, CustomerOrder } from '../types';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  promoCode: string | null;
  onClose: () => void;
  onOrderComplete: (order: CustomerOrder) => void;
}

export function CheckoutModal({
  open,
  items,
  promoCode,
  onClose,
  onOrderComplete,
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Maharashtra');
  const [pinCode, setPinCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [upiId, setUpiId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<CustomerOrder | null>(null);

  useEffect(() => {
    if (!open) {
      setConfirmedOrder(null);
      setErrors({});
      setSubmitting(false);
      return;
    }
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
  const shipping =
    items.length === 0 || subtotal - discount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const total = subtotal - discount + shipping;

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) next.fullName = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Enter a 10-digit mobile number.';
    }
    if (address.trim().length < 5) next.address = 'Enter your delivery address.';
    if (city.trim().length < 2) next.city = 'Enter your city.';
    if (!/^\d{6}$/.test(pinCode.trim())) next.pinCode = 'Enter a valid 6-digit PIN code.';
    if (paymentMethod === 'upi' && !upiId.includes('@')) {
      next.upiId = 'Enter a demo UPI ID (e.g. name@upi).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setTimeout(() => {
      const orderNum = `VERLY-${Math.floor(10000 + Math.random() * 89999)}`;
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + 4);

      const order: CustomerOrder = {
        orderNumber: orderNum,
        placedAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        paymentMethod,
        status: 'Confirmed — Preparing Dispatch',
        customer: {
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          address: address.trim(),
          city: city.trim(),
          state,
          pinCode: pinCode.trim(),
        },
        items: [...items],
        subtotal,
        discount,
        promoCode,
        shipping,
        total,
        estimatedDelivery: deliveryDate.toLocaleDateString('en-IN', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
        }),
      };

      setConfirmedOrder(order);
      setSubmitting(false);
      onOrderComplete(order);
    }, 500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-[#0A0A0A]/60 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[920px] max-h-[100dvh] sm:max-h-[90vh] bg-[#FAF5EE] overflow-y-auto border-2 border-[#0A0A0A] sm:rounded-2xl shadow-2xl animate-modal-rise"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 sm:px-8 py-5 border-b-2 border-[#0A0A0A] bg-[#FCFAF8] flex items-center justify-between">
          <div>
            <h2
              style={{ fontFamily: 'var(--font-heading)' }}
              className="text-xl sm:text-2xl text-[#0A0A0A]"
            >
              {confirmedOrder ? 'Order Confirmed' : 'Checkout'}
            </h2>
            <p className="text-xs text-[#6E4F26] mt-0.5">
              {confirmedOrder
                ? 'Saved to your order history'
                : 'Door-to-door delivery across India · Demo checkout (no charge)'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-9 h-9 border-2 border-[#0A0A0A] hover:bg-[#E5D4BA] flex items-center justify-center rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex items-start gap-4 p-5 bg-[#6B6426]/12 border-2 border-[#6B6426] rounded-xl">
              <div className="w-9 h-9 rounded-full bg-[#6B6426] text-white flex items-center justify-center shrink-0">
                <Check className="w-4 h-4" />
              </div>
              <div>
                <p className="font-mono text-xs font-medium text-[#6B3F26]">
                  Order {confirmedOrder.orderNumber}
                </p>
                <h3 className="text-lg font-bold text-[#0A0A0A] mt-0.5">
                  {confirmedOrder.status}
                </h3>
                <p className="text-sm text-[#0A0A0A]/80 mt-1">
                  Updates will be sent to {confirmedOrder.customer.email}. Estimated
                  delivery:{' '}
                  <span className="font-semibold text-[#0A0A0A]">
                    {confirmedOrder.estimatedDelivery}
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 bg-[#FCFAF8] border-2 border-[#0A0A0A] rounded-xl space-y-1.5 text-sm">
                <h4 className="text-xs font-semibold text-[#6E4F26] mb-2">
                  Delivery Address
                </h4>
                <p className="font-bold text-[#0A0A0A]">{confirmedOrder.customer.fullName}</p>
                <p className="text-[#0A0A0A]/80">{confirmedOrder.customer.address}</p>
                <p className="text-[#0A0A0A]/80">
                  {confirmedOrder.customer.city}, {confirmedOrder.customer.state} —{' '}
                  {confirmedOrder.customer.pinCode}
                </p>
                <p className="text-[#6E4F26] font-mono text-xs pt-1">
                  {confirmedOrder.paymentMethod === 'cod'
                    ? 'Payment: Cash on Delivery'
                    : confirmedOrder.paymentMethod === 'upi'
                    ? 'Payment: UPI Confirmed'
                    : 'Payment: Card Confirmed'}
                </p>
              </div>

              <div className="p-5 bg-[#FCFAF8] border-2 border-[#0A0A0A] rounded-xl">
                <h4 className="text-xs font-semibold text-[#6E4F26] mb-3">
                  Items Ordered
                </h4>
                <ul className="space-y-2 text-sm">
                  {confirmedOrder.items.map((item) => (
                    <li
                      key={`${item.productId}-${item.variantId}`}
                      className="flex justify-between gap-2"
                    >
                      <span className="text-[#0A0A0A]">
                        {item.quantity} × {item.name} ({item.size})
                      </span>
                      <span className="font-mono tabular-nums text-[#0A0A0A]">
                        ₹{item.unitPrice * item.quantity}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-3 border-t border-[#E5D4BA] flex justify-between font-bold text-sm text-[#0A0A0A]">
                  <span>Total</span>
                  <span className="font-mono tabular-nums">₹{confirmedOrder.total}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-sm font-semibold bg-[#6B3F26] text-white border-2 border-[#0A0A0A] hover:bg-[#57321D] rounded-md cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A] mb-4">
                  Delivery Details (India)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-[#FCFAF8] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md"
                      placeholder="Aarav Sharma"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-[#FCFAF8] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md"
                      placeholder="aarav@example.com"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-[#FCFAF8] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md"
                      placeholder="9876543210"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700 mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                      Flat / Street Address
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-[#FCFAF8] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md"
                      placeholder="14 MG Road, Indiranagar"
                    />
                    {errors.address && (
                      <p className="text-xs text-red-700 mt-1">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-[#FCFAF8] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md"
                      placeholder="Bengaluru"
                    />
                    {errors.city && (
                      <p className="text-xs text-red-700 mt-1">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                      PIN Code
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-3 py-2.5 text-sm font-mono bg-[#FCFAF8] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md"
                      placeholder="560038"
                    />
                    {errors.pinCode && (
                      <p className="text-xs text-red-700 mt-1">{errors.pinCode}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                      State / Union Territory
                    </label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-[#FCFAF8] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5D4BA]">
                <h3 className="text-sm font-bold text-[#0A0A0A] mb-3">Payment Method</h3>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'upi', label: 'UPI', sub: 'GPay / PhonePe' },
                      { id: 'card', label: 'Card', sub: 'Credit / Debit' },
                      { id: 'cod', label: 'COD', sub: 'Cash on Delivery' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`p-3 text-left border-2 rounded-lg cursor-pointer transition-colors ${
                        paymentMethod === opt.id
                          ? 'border-[#0A0A0A] bg-[#E5D4BA]/45'
                          : 'border-[#E5D4BA] bg-[#FCFAF8]'
                      }`}
                    >
                      <span className="block text-xs font-bold text-[#0A0A0A]">
                        {opt.label}
                      </span>
                      <span className="block text-[10px] text-[#6E4F26] mt-0.5">
                        {opt.sub}
                      </span>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'upi' && (
                  <div className="mt-4">
                    <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                      UPI ID (Demo)
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="name@upi"
                      className="w-full sm:w-64 px-3 py-2 text-sm font-mono bg-[#FCFAF8] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md"
                    />
                    {errors.upiId && (
                      <p className="text-xs text-red-700 mt-1">{errors.upiId}</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 bg-[#FCFAF8] border-t-2 lg:border-t-0 lg:border-l-2 border-[#0A0A0A] flex flex-col">
              <h3 className="text-sm font-bold text-[#0A0A0A] mb-4">Order Summary</h3>
              <ul className="space-y-3 flex-1">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.variantId}`}
                    className="flex justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#0A0A0A]">{item.name}</p>
                      <p className="text-[#6E4F26]">
                        {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="font-mono tabular-nums text-[#0A0A0A]">
                      ₹{item.unitPrice * item.quantity}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="mt-6 pt-4 border-t border-[#E5D4BA] space-y-2 text-xs text-[#6E4F26]">
                <div className="flex justify-between">
                  <dt>Subtotal</dt>
                  <dd className="font-mono text-[#0A0A0A] tabular-nums">₹{subtotal}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#6B3F26] font-medium">
                    <dt>Promo ({promoCode})</dt>
                    <dd className="font-mono tabular-nums">−₹{discount}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt>India Shipping</dt>
                  <dd className="font-mono text-[#0A0A0A] tabular-nums">
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </dd>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#E5D4BA] text-base font-bold text-[#0A0A0A]">
                  <dt>Total</dt>
                  <dd className="font-mono tabular-nums">₹{total}</dd>
                </div>
              </dl>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full py-3 text-sm font-semibold bg-[#6B3F26] text-white border-2 border-[#0A0A0A] hover:bg-[#57321D] disabled:opacity-60 transition-colors rounded-md cursor-pointer tabular-nums"
              >
                {submitting
                  ? 'Placing Order...'
                  : paymentMethod === 'cod'
                  ? `Place COD Order — ₹${total}`
                  : `Pay & Place Order — ₹${total}`}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
