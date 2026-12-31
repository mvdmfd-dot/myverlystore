import { Package, X } from 'lucide-react';
import { useEffect } from 'react';
import type { CustomerOrder } from '../types';

interface OrdersModalProps {
  open: boolean;
  orders: CustomerOrder[];
  onClose: () => void;
}

export function OrdersModal({ open, orders, onClose }: OrdersModalProps) {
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

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0A0A0A]/50 backdrop-blur-[1px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Order history"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-[460px] h-full bg-[#FAF5EE] border-l-2 border-[#0A0A0A] flex flex-col animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b-2 border-[#0A0A0A] flex items-center justify-between">
          <div>
            <h2
              style={{ fontFamily: 'var(--font-heading)' }}
              className="text-xl text-[#0A0A0A]"
            >
              My Orders
            </h2>
            <p className="text-xs text-[#6E4F26]">Saved locally in your browser</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order history"
            className="w-9 h-9 border-2 border-[#0A0A0A] bg-[#FCFAF8] hover:bg-[#E5D4BA] flex items-center justify-center rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orders.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Package className="w-8 h-8 stroke-[1.5] text-[#6B3F26] mb-3" />
              <p className="text-sm font-bold text-[#0A0A0A]">No orders yet</p>
              <p className="text-xs text-[#6E4F26] mt-1 max-w-[240px]">
                Once you place an order, your receipt and delivery estimate will show up here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.orderNumber}
                  className="p-5 bg-[#FCFAF8] border-2 border-[#0A0A0A] rounded-xl space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[#0A0A0A]">
                      {order.orderNumber}
                    </span>
                    <span className="text-xs text-[#6E4F26]">{order.placedAt}</span>
                  </div>
                  <p className="text-xs font-semibold text-[#6B6426]">{order.status}</p>
                  <ul className="space-y-1 text-xs text-[#0A0A0A]/80 border-t border-[#E5D4BA] pt-2.5">
                    {order.items.map((item) => (
                      <li
                        key={`${order.orderNumber}-${item.productId}-${item.variantId}`}
                        className="flex justify-between gap-2"
                      >
                        <span>
                          {item.quantity} × {item.name}
                        </span>
                        <span className="font-mono tabular-nums text-[#0A0A0A]">
                          ₹{item.unitPrice * item.quantity}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between pt-2.5 border-t border-[#E5D4BA] text-xs">
                    <span className="text-[#6E4F26]">
                      Est. {order.estimatedDelivery} · {order.customer.city}
                    </span>
                    <span className="font-mono font-bold text-[#0A0A0A] tabular-nums">
                      ₹{order.total}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
