import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  maxWidthClass?: string;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-2xl',
}: ModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#131D17]/60 backdrop-blur-sm transition-opacity duration-200 dark:bg-black/75"
        aria-hidden="true"
      />
      <div
        className={`relative z-10 max-h-[90vh] w-full overflow-y-auto rounded-md border border-[#DDD5C7] bg-[#FCFBF8] shadow-2xl dark:border-[#28332C] dark:bg-[#151C18] ${maxWidthClass}`}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#DDD5C7] bg-[#FCFBF8]/95 px-6 py-5 backdrop-blur-md sm:px-8 dark:border-[#28332C] dark:bg-[#151C18]/95">
          <div className="min-w-0">
            {subtitle && (
              <p className="font-mono text-xs text-[#3F5B48] tabular-nums dark:text-[#CBB286]">
                {subtitle}
              </p>
            )}
            <h3 className="editorial-headline mt-1 text-2xl font-medium leading-tight text-[#181A17] sm:text-[30px] dark:text-[#F2EFE8]">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#575B54] transition-colors duration-200 hover:bg-[#F1ECE1] hover:text-[#233329] dark:text-[#A6ACA4] dark:hover:bg-[#1D2621] dark:hover:text-[#F2EFE8]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
