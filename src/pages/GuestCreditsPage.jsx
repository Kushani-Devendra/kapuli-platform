import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchPill, Pagination, paginate } from '../components/ui/Bits';

function guestBalance(g) { return g.credits.reduce((s, c) => s + c.remaining, 0); }
function guestBrands(g) { return [...new Set(g.bookings.map((b) => b.brand))]; }

export default function GuestCreditsPage() {
  const { tenant, setTenant, brands, toast } = useApp();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);

  const filtered = tenant.guests.filter((g) => {
    const matchQ = !q || g.name.toLowerCase().includes(q.toLowerCase()) || g.email.toLowerCase().includes(q.toLowerCase()) || g.bookings.some((b) => b.ref.toLowerCase().includes(q.toLowerCase()));
    const matchF = filter === 'all' || guestBalance(g) > 0;
    return matchQ && matchF;
  });
  const { pageItems, totalPages, total } = paginate(filtered, page, 8);

  return (
    <section className="page active">
      <div className="page-eyebrow">Tenant settings</div>
      <h1 className="page-title">Guest Credits</h1>
      <div className="section-caption" style={{ marginTop: -14 }}>Combined balance across all brands</div>

      <div className="card" style={{ marginBottom: 22 }}>
        <div className="field-row">
          <div className="field">
            <label>Redemption scope</label>
            <select value={tenant.redemptionScope} onChange={(e) => setTenant((t) => ({ ...t, redemptionScope: e.target.value }))}>
              <option value="full-pool">Full Pool — redeem on either brand</option>
              <option value="earned-brand-only">Earned-Brand-Only — redeem only where earned</option>
            </select>
          </div>
          <div className="field" style={{ maxWidth: 220 }}>
            <label>Expiry reminder email</label>
            <div className="suffix-input"><input type="number" min="1" value={tenant.expiryReminderDays} onChange={(e) => setTenant((t) => ({ ...t, expiryReminderDays: +e.target.value }))} /><span className="suffix-tag">days before expiry</span></div>
          </div>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat"><div className="num">{tenant.guests.length}</div><div className="lbl">Guests with credit history</div></div>
        <div className="stat"><div className="num">${tenant.guests.reduce((s, g) => s + guestBalance(g), 0)}</div><div className="lbl">Total available balance</div></div>
      </div>

      <div className="filter-row">
        <SearchPill value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search name, email or booking ref" width={260} />
        <select className="pill-select" value={filter} onChange={(e) => { setFilter(e.target.value); setPage(1); }}>
          <option value="all">All guests</option>
          <option value="has-balance">Has available balance</option>
        </select>
      </div>

      <table>
        <thead><tr><th style={{ width: '22%' }}>Guest</th><th>Brand</th><th>Bookings</th><th style={{ width: '14%' }}>Balance</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
        <tbody>
          {pageItems.map((g) => (
            <tr key={g.travelerId}>
              <td>{g.name}<div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{g.email}</div></td>
              <td>{guestBrands(g).map((b) => brands[b].label).join(', ')}</td>
              <td>{g.bookings.map((b) => b.ref).join(', ')}</td>
              <td>${guestBalance(g)}</td>
              <td style={{ textAlign: 'right' }}><button className="btn-text" onClick={() => toast('Apply credit — demo only')}>Apply credit</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <div className="empty">No guests match your search.</div>}
      <Pagination page={page} totalPages={totalPages} total={total} pageSize={8} onPage={setPage} />
    </section>
  );
}
