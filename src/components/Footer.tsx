import { Instagram, Youtube } from 'lucide-react';

interface FooterProps {
  onOpenOrders: () => void;
}

export function Footer({ onOpenOrders }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#0A0A0A] text-[#FAF5EE] border-t-2 border-[#0A0A0A]">
      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p
              style={{ fontFamily: 'var(--font-heading)' }}
              className="text-5xl tracking-tight text-[#FAF5EE] leading-none"
            >
              VERLY<span className="text-[#C88B63]">.</span>
            </p>
            <p
              style={{ fontFamily: 'var(--font-heading)' }}
              className="mt-3 text-base text-[#E5D4BA]"
            >
              Simple Care. Real Beauty.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF5EE]/75">
              Everyday skincare made simple — facewashes and soaps that take on acne, tan
              and body odour for every skin, every age.
            </p>
          </div>

          <nav aria-label="Footer links" className="flex flex-col gap-2.5 text-sm">
            <p className="text-xs font-semibold text-[#E5D4BA] mb-1">Menu</p>
            <a href="#shop" className="hover:text-[#E5D4BA] transition-colors">
              Shop the range
            </a>
            <a href="#problems" className="hover:text-[#E5D4BA] transition-colors">
              Skin problems
            </a>
            <a href="#why" className="hover:text-[#E5D4BA] transition-colors">
              Why Verly?
            </a>
            <a href="#about" className="hover:text-[#E5D4BA] transition-colors">
              About us
            </a>
            <a href="#contact" className="hover:text-[#E5D4BA] transition-colors">
              Contact &amp; FAQs
            </a>
            <button
              type="button"
              onClick={onOpenOrders}
              className="text-left hover:text-[#E5D4BA] transition-colors cursor-pointer"
            >
              My Orders
            </button>
          </nav>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold text-[#E5D4BA]">Say hi</p>
            <p className="text-sm text-[#FAF5EE]/75">
              Shipping across India, door to door. Free delivery above ₹599.
            </p>
            <p className="font-mono text-xs text-[#E5D4BA]">
              Use code VERLY15 for 15% off
            </p>
            <div className="pt-2 flex gap-3">
              <a
                href="#contact"
                aria-label="VERLY on Instagram"
                className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-white/30 text-[#FAF5EE] hover:border-[#E5D4BA] hover:text-[#E5D4BA] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="VERLY on YouTube"
                className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-white/30 text-[#FAF5EE] hover:border-[#E5D4BA] hover:text-[#E5D4BA] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#FAF5EE]/60">
          <p>© {currentYear} VERLY. All rights reserved.</p>
          <p>Made for Indian skin · Ships across India</p>
        </div>
      </div>
    </footer>
  );
}
