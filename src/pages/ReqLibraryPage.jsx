import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchPill, Pagination, paginate, PillBadge } from '../components/ui/Bits';
import { inputTypeLabel } from '../data/mockData';

export default function ReqLibraryPage() {
  const { brand, activeBrand, setBrands, toast } = useApp();
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const filtered = brand.requirements.filter((r) => {
    const matchQ = !q || r.name.toLowerCase().includes(q.toLowerCase());
    const matchS = statusFilter === 'all' || (statusFilter === 'active' ? r.active : !r.active);
    return matchQ && matchS;
  });
  const { pageItems, totalPages, total } = paginate(filtered, page, 10);

  function addRequirement() {
    const id = 'r' + Math.random().toString(36).slice(2, 7);
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], requirements: [...b[activeBrand].requirements, { id, name: 'New requirement', description: '', inputType: 'text-short', options: [], requiredForAll: true, dueDate: '30', reviewRequired: false, active: true }] } }));
    toast('Requirement created');
  }
  function toggleActive(id) {
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], requirements: b[activeBrand].requirements.map((r) => r.id === id ? { ...r, active: !r.active } : r) } }));
  }

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Requirements Library</h1>

      <div className="stats-row">
        <div className="stat"><div className="num">{brand.requirements.length}</div><div className="lbl">Total requirements</div></div>
        <div className="stat"><div className="num">{brand.requirements.filter((r) => r.active).length}</div><div className="lbl">Active</div></div>
      </div>

      <div className="filter-row">
        <SearchPill value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search requirements" width={240} />
        <select className="pill-select" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <div className="spacer" />
        <button className="btn btn-primary" onClick={addRequirement}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" width="14" height="14"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          New requirement
        </button>
      </div>

      <table>
        <thead><tr><th style={{ width: '20%' }}>Requirement</th><th>Input type</th><th>Required for</th><th>Default due</th><th>Review</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
        <tbody>
          {pageItems.map((r) => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{inputTypeLabel(r.inputType)}</td>
              <td>{r.requiredForAll ? 'All travelers' : 'Optional'}</td>
              <td>{r.dueDate} days before</td>
              <td>{r.reviewRequired ? 'Required' : 'Not required'}</td>
              <td><PillBadge kind={r.active ? 'yes' : 'no'}>{r.active ? 'Active' : 'Inactive'}</PillBadge></td>
              <td style={{ textAlign: 'right' }}><button className="btn-text" onClick={() => toggleActive(r.id)}>{r.active ? 'Deactivate' : 'Activate'}</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <div className="empty">No requirements match your search.</div>}
      <Pagination page={page} totalPages={totalPages} total={total} pageSize={10} onPage={setPage} />
    </section>
  );
}
