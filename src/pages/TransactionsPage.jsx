import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchPill, Pagination, paginate } from '../components/ui/Bits';

export default function TransactionsPage() {
  const { tenant, brand, activeBrand } = useApp();
  const [q, setQ] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [page, setPage] = useState(1);

  const rows = Object.entries(tenant.bookings)
    .filter(([, b]) => b.brand === activeBrand)
    .flatMap(([ref, b]) => b.travelers.flatMap((t) => t.transactions.map((tx) => ({ ref, tripName: b.tripName, guest: t.name, tx }))));

  const filtered = rows.filter(({ ref, guest, tx }) => {
    const matchQ = !q || ref.toLowerCase().includes(q.toLowerCase()) || guest.toLowerCase().includes(q.toLowerCase());
    const matchT = typeFilter === 'all' || tx.type === typeFilter;
    return matchQ && matchT;
  });
  const { pageItems, totalPages, total } = paginate(filtered, page, 12);

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Transactions</h1>
      <div className="section-caption" style={{ marginTop: -14 }}>All payment activity for this brand. Manage Stripe under Settings → Payments.</div>
      <div className="filter-row">
        <SearchPill value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search guest, trip, or booking ref" width={260} />
        <select className="pill-select" value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}>
          <option value="all">All types</option>
          <option value="payment-cc">Payments</option>
          <option value="refund">Refund</option>
          <option value="additional-cost">Additional charge</option>
        </select>
      </div>
      <table>
        <thead><tr><th>Date</th><th>Guest</th><th>Trip / Booking</th><th>Type</th><th style={{ textAlign: 'right' }}>Amount</th></tr></thead>
        <tbody>
          {pageItems.map(({ ref, tripName, guest, tx }) => (
            <tr key={tx.id}>
              <td>{tx.date}</td><td>{guest}</td>
              <td>{tripName}<div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{ref}</div></td>
              <td>{tx.type}</td>
              <td style={{ textAlign: 'right' }}>${tx.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <div className="empty">No transactions match your search.</div>}
      <Pagination page={page} totalPages={totalPages} total={total} pageSize={12} onPage={setPage} />
    </section>
  );
}
