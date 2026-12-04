import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function PosterModal({ poster, onClose }) {
  useEffect(() => {
    if (!poster) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [poster, onClose]);

  if (!poster) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={poster.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 m-0">
              {poster.title}
            </h3>
            {poster.subtitle && (
              <p className="text-xs text-slate-500 m-0">{poster.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close poster preview"
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-auto p-4 bg-slate-100 flex justify-center">
          <img
            src={poster.src}
            alt={poster.title}
            className="max-w-full h-auto rounded-lg shadow-sm"
          />
        </div>
      </div>
    </div>
  );
}
