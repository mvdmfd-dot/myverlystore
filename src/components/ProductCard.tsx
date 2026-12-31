import { Heart } from 'lucide-react';
import type { Product } from '../types';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onSelect,
  onQuickAdd,
  onToggleWishlist,
}: ProductCardProps) {
  const defaultVariant = product.variants[0];

  return (
    <article className="group flex flex-col h-full bg-[#FCFAF8] border-2 border-[#0A0A0A] rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      {/* Studio Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF5EE] border-b-2 border-[#0A0A0A]">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="block w-full h-full cursor-pointer text-left focus-visible:outline-offset-[-2px]"
          aria-label={`View details for ${product.name}`}
        >
          <SafeImage
            src={product.image}
            alt={product.imageAlt}
            fallbackLabel={product.name}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </button>

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from saved items`
              : `Save ${product.name}`
          }
          aria-pressed={isWishlisted}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF5EE]/95 border border-[#0A0A0A]/20 hover:bg-white text-[#0A0A0A] flex items-center justify-center transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 stroke-[1.8] transition-colors ${
              isWishlisted ? 'fill-[#6B3F26] text-[#6B3F26]' : 'text-[#0A0A0A]'
            }`}
          />
        </button>
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-[#6E4F26] font-medium mb-1.5">
          <span>
            {product.category}
            <span aria-hidden="true" className="mx-1.5">·</span>
            For {product.problem}
          </span>
          <span className="font-mono text-[11px]">{defaultVariant.size}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="text-left cursor-pointer"
        >
          <h3 className="text-lg font-bold text-[#0A0A0A] leading-snug group-hover:text-[#6B3F26] transition-colors">
            {product.name}
          </h3>
        </button>

        <p className="text-sm text-[#6E4F26] mt-1.5 leading-relaxed">
          {product.tagline}
        </p>

        <div className="mt-auto pt-5 border-t border-[#E5D4BA] flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="font-mono text-lg font-medium text-[#0A0A0A] tabular-nums">
              ₹{defaultVariant.price}
            </span>
            <span className="text-[11px] text-[#6E4F26]">Incl. of all taxes</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="px-3 py-2 text-xs font-semibold text-[#0A0A0A] border-2 border-[#0A0A0A] hover:bg-[#E5D4BA]/40 transition-colors rounded-md whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
            >
              Details
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              className="px-3.5 py-2 text-xs font-semibold bg-[#6B3F26] text-white border-2 border-[#0A0A0A] hover:bg-[#57321D] transition-colors rounded-md whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
