export default function FormModal({ open, title, children, onClose, onSubmit }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
      {/* Click outside to close */}
      <div
        className="absolute inset-0"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl card-elevated rounded-2xl p-8 animate-scale-in max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-1">{title}</h3>
            <p className="text-sm text-slate-600">Fill in the details below to continue</p>
          </div>
          <button 
            className="text-slate-400 hover:text-slate-900 transition-colors"
            onClick={onClose}
            title="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit?.();
          }}
          className="space-y-6"
        >
          {/* Form Content */}
          <div className="space-y-5">
            {children}
          </div>

          {/* Divider */}
          <div className="border-t border-slate-200" />

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="btn-outline"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
            >
              <span>Save Changes</span>
              <span className="ml-2">→</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
