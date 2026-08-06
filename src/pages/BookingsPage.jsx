import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchPill, Pagination, paginate, StatusDot } from '../components/ui/Bits';

function travelerBalance(t) {
  const charge = t.transactions.filter((x) => ['base-cost', 'additional-cost'].includes(x.type)).reduce((s, x) => s + x.amount, 0);
  const paid = t.transactions.filter((x) => x.type.startsWith('payment')).reduce((s, x) => s + x.amount, 0);
  return charge - paid;
}

function BookingDetail({ bookingRef, booking, traveler, onClose }) {
  const balance = travelerBalance(traveler);
  return (
    <section className="page active">
      <div className="page-eyebrow"><span className="xlink" style={{ cursor: 'pointer' }} onClick={onClose}>Bookings</span> / {bookingRef}</div>
      <h1 className="page-title">{traveler.name}{traveler.isPrimary && ' (Primary)'}</h1>

      <div className="stats-row">
        <div className="stat"><div className="num">{booking.tripName}</div><div className="lbl">Trip</div></div>
        <div className="stat"><div className="num">${balance}</div><div className="lbl">Balance remaining</div></div>
      </div>

      <div className="section">
        <div className="section-title">Trip</div>
        <div className="card">
          <div className="row-between"><div className="row-label"><b>Departure</b></div><span>{booking.departureDate} → {booking.returnDate}</span></div>
          <div className="row-between"><div className="row-label"><b>Route</b></div><span>{booking.departureCity} → {booking.endCity}</span></div>
          <div className="row-between"><div className="row-label"><b>Status</b></div><StatusDot status={balance <= 0 ? 'active' : 'pending'}>{booking.statusOverride || (balance <= 0 ? 'Fully Paid' : 'Pending Payment')}</StatusDot></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Transaction ledger</div>
        <table>
          <thead><tr><th>Date</th><th>Type</th><th>Note</th><th style={{ textAlign: 'right' }}>Amount</th></tr></thead>
          <tbody>
            {traveler.transactions.map((tx) => (
              <tr key={tx.id}><td>{tx.date}</td><td>{tx.type}</td><td>{tx.note || '—'}</td><td style={{ textAlign: 'right' }}>${tx.amount}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function BookingsPage() {
  const { tenant, brand, activeBrand } = useApp();
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [openKey, setOpenKey] = useState(null);

  const rows = Object.entries(tenant.bookings)
    .filter(([, b]) => b.brand === activeBrand)
    .flatMap(([ref, b]) => b.travelers.map((t) => ({ ref, booking: b, traveler: t })));

  const filtered = rows.filter(({ ref, traveler }) => {
    const matchQ = !q || ref.toLowerCase().includes(q.toLowerCase()) || traveler.name.toLowerCase().includes(q.toLowerCase());
    return matchQ && statusFilter === 'all'; // status derivation simplified
  });
  const { pageItems, totalPages, total } = paginate(filtered, page, 10);

  if (openKey) {
    const row = rows.find((r) => r.ref + r.traveler.name === openKey);
    if (row) return <BookingDetail bookingRef={row.ref} booking={row.booking} traveler={row.traveler} onClose={() => setOpenKey(null)} />;
    setOpenKey(null);
  }

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Bookings</h1>
      <div className="section-caption" style={{ marginTop: -14 }}>All bookings for this brand.</div>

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
            <tr key={ref + traveler.name + i} className="row-click" style={{ cursor: 'pointer' }} onClick={() => setOpenKey(ref + traveler.name)}>
              <td>{traveler.name}{traveler.isPrimary && ' (Primary)'}</td>
              <td>{booking.tripName}<div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{ref}</div></td>
              <td>{booking.statusOverride || (travelerBalance(traveler) <= 0 ? 'Fully Paid' : 'Pending Payment')}</td>
              <td>${travelerBalance(traveler)}</td>
              <td style={{ textAlign: 'right' }}><button className="btn-text">View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <div className="empty">No bookings match your search.</div>}
      <Pagination page={page} totalPages={totalPages} total={total} pageSize={10} onPage={setPage} />
    </section>
  );
}
