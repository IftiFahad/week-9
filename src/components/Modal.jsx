import { useEffect } from 'react';
import Button from './Button';

/**
 * Reusable modal dialog supporting Escape key and backdrop dismissal.
 */
function Modal({ isOpen, onClose, title, badge, subtitle, children, footer }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ysse-ink/60 backdrop-blur-[2px] flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-xl shadow-xl border border-ysse-border overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4 border-b border-ysse-border">
          <div>
            {badge && (
              <span className="inline-block px-2.5 py-1 rounded-full text-xs font-bold bg-ysse-mint-deep text-ysse-flag">
                {badge}
              </span>
            )}
            <h2 id="modal-title" className="text-xl font-bold text-ysse-ink mt-2 mb-1">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-ysse-muted">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            className="text-2xl leading-none text-ysse-muted hover:text-ysse-ink px-1.5 py-0.5 cursor-pointer"
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        <div className="px-6 py-5 text-ysse-muted leading-relaxed">
          {children}
        </div>

        <div className="px-6 py-4 border-t border-ysse-border flex justify-end">
          {footer || (
            <Button variant="secondary" size="sm" onClick={onClose}>
              Close
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Modal;
