import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 px-4 py-3 bg-[#0A0A0A] text-[#FAF5EE] border-2 border-[#E5D4BA] text-xs font-semibold shadow-xl flex items-center gap-2.5 rounded-lg animate-modal-rise"
    >
      <Check className="w-3.5 h-3.5 text-[#E5D4BA]" />
      <span>{message}</span>
    </div>
  );
}
