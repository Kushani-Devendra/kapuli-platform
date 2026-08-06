import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchPill, Pagination, paginate } from '../components/ui/Bits';

function travelerBalance(t) {
  const charge = t.transactions.filter((x) => ['base-cost', 'additional-cost'].includes(x.type)).reduce((s, x) => s + x.amount, 0);
  const paid = t.transactions.filter((x) => x.type.startsWith('payment')).reduce((s, x) => s + x.amount, 0);
  return charge - paid;
}

export default function BookingsPage() {
  const { tenant, brand, activeBrand, toast } = useApp();
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const rows = Object.entries(tenant.bookings)
    .filter(([, b]) => b.brand === activeBrand)
    .flatMap(([ref, b]) => b.travelers.map((t) => ({ ref, booking: b, traveler: t })));

  const filtered = rows.filter(({ ref, traveler }) => {
    const matchQ = !q || ref.toLowerCase().includes(q.toLowerCase()) || traveler.name.toLowerCase().includes(q.toLowerCase());
    return matchQ && statusFilter === 'all'; // status derivation simplified
  });
  const { pageItems, totalPages, total } = paginate(filtered, page, 10);

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Bookings</h1>
      <div className="section-caption" style={{ marginTop: -14 }}>Every payment and credit for this guest.</div>

      <div className="filter-row">
        <SearchPill value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search booking ref or guest" width={260} />
        <select className="pill-select" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="all">All statuses</option>
          <option value="pending-payment">Pending Payment</option>
          <option value="confirmed">Confirmed</option>
          <option value="fully-paid">Fully Paid</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <table>
        <thead><tr><th>Guest on Trip</th><th>Trip / Booking</th><th>Status</th><th>Balance remaining</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
        <tbody>
          {pageItems.map(({ ref, booking, traveler }, i) => (
            <tr key={ref + traveler.name + i}>
              <td>{traveler.name}{traveler.isPrimary && ' (Primary)'}</td>
              <td>{booking.tripName}<div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{ref}</div></td>
              <td>{booking.statusOverride || (travelerBalance(traveler) <= 0 ? 'Fully Paid' : 'Pending Payment')}</td>
              <td>${travelerBalance(traveler)}</td>
              <td style={{ textAlign: 'right' }}><button className="btn-text" onClick={() => toast('Open booking — demo only')}>View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <div className="empty">No bookings match your search.</div>}
      <Pagination page={page} totalPages={totalPages} total={total} pageSize={10} onPage={setPage} />
    </section>
  );
}
