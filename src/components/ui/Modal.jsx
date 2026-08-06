export default function Modal({ show, onClose, title, children, foot, wide, size }) {
  if (!show) return null;
  const cls = ['modal', wide ? 'wide' : '', size === 'md' ? 'modal-md' : '', size === 'lg' ? 'modal-lg' : ''].filter(Boolean).join(' ');
  return (
    <div className={`modal-overlay show`} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className={cls}>
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="modal-body scroll">{children}</div>
        {foot && <div className="modal-foot">{foot}</div>}
      </div>
    </div>
  );
}
