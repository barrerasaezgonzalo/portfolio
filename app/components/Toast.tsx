import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

interface ToastProps {
  message: string;
  description?: string;
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
}

export function Toast({
  message,
  description,
  isVisible,
  onClose,
  duration = 30000,
}: ToastProps) {
  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-6 right-6 z-50 w-full max-w-sm px-4 sm:px-0"
    >
      <div className="relative flex items-start gap-3 overflow-hidden rounded-xl border border-amber-500/70 bg-[#0f1117]/20 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-md">
        <div className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full bg-amber-500/15 blur-2xl" />

        <div className="relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-400">
          <CheckCircle2 className="h-4 w-4" />
        </div>

        <div className="relative min-w-0 flex-1">
          <p className="mt-0.5 text-sm font-semibold text-slate-300">
            {message}
          </p>
          {description && (
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {description}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close notification"
          className="relative rounded-md p-1 -top-1 cursor-pointer text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
