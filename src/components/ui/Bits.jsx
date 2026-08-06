import { useApp } from '../../context/AppContext';

export function StatusDot({ status, children }) {
  return (
    <span className={`status-dot ${status}`}>
      <span className="d" />{children}
    </span>
  );
}

export function PillBadge({ kind = 'yes', children }) {
  return <span className={`pill-badge ${kind}`}>{children}</span>;
}

export function SearchPill({ value, onChange, placeholder, width }) {
  return (
    <div className="search-pill" style={width ? { width } : undefined}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
}

export function Copyable({ value, label }) {
  const { toast } = useApp();
  if (!value) return '—';
  const copy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).then(() => toast((label || 'Copied') + ' copied')).catch(() => toast('Could not copy'));
    } else {
      toast('Could not copy');
    }
  };
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
      {value}
      <button type="button" className="copy-icon" title="Copy" onClick={(e) => { e.stopPropagation(); copy(); }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      </button>
    </span>
  );
}

export function Toggle({ checked, onChange, disabled }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={!!checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      <span className="track"><span className="knob" /></span>
    </label>
  );
}

export function Pagination({ page, totalPages, total, pageSize, onPage }) {
  if (total <= pageSize) return null;
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);
  const range = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) range.push(p);
    else if (range[range.length - 1] !== '…') range.push('…');
  }
  return (
    <div className="pagination-bar">
      <div className="pagination-info">{start}–{end} of {total}</div>
      <div className="pagination-controls">
        <button className="page-btn" disabled={page <= 1} onClick={() => onPage(page - 1)}>‹</button>
        {range.map((p, i) => p === '…'
          ? <span className="page-ellipsis" key={'e' + i}>…</span>
          : <button key={p} className={`page-btn${p === page ? ' active' : ''}`} onClick={() => onPage(p)}>{p}</button>)}
        <button className="page-btn" disabled={page >= totalPages} onClick={() => onPage(page + 1)}>›</button>
      </div>
    </div>
  );
}

export function paginate(items, page, pageSize) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const clampedPage = Math.min(Math.max(1, page), totalPages);
  const start = (clampedPage - 1) * pageSize;
  return { pageItems: items.slice(start, start + pageSize), totalPages, page: clampedPage, total: items.length };
}
