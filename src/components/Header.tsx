import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onOpenOrders: () => void;
}

const NAV_LINKS = [
  { label: 'Shop', href: '#shop' },
  { label: 'Problems', href: '#problems' },
  { label: 'Why Verly', href: '#why' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ bagCount, onOpenBag, onOpenOrders }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF5EE]/95 backdrop-blur-sm border-b-2 border-[#0A0A0A]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element bold wordmark */}
        <a
          href="#top"
          style={{ fontFamily: 'var(--font-heading)' }}
          className="text-2xl tracking-tight text-[#0A0A0A] whitespace-nowrap shrink-0 leading-none"
        >
          VERLY<span className="text-[#6B3F26]">.</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#0A0A0A]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#6B3F26] hover:underline underline-offset-4 decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="px-4 py-2 text-xs font-semibold bg-[#0A0A0A] text-[#FAF5EE] hover:bg-[#6B3F26] transition-colors rounded-md whitespace-nowrap shrink-0 cursor-pointer tabular-nums min-h-[40px]"
          >
            Bag ({bagCount})
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 text-[#0A0A0A] hover:bg-[#E5D4BA]/40 rounded-md min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t-2 border-[#0A0A0A] bg-[#FAF5EE] px-5 py-4 flex flex-col gap-1 animate-fade-in"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-sm font-semibold text-[#0A0A0A] border-b border-[#E5D4BA]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenOrders();
            }}
            className="py-2.5 text-left text-sm font-semibold text-[#6B3F26] cursor-pointer"
          >
            My Orders
          </button>
        </nav>
      )}
    </header>
  );
}
