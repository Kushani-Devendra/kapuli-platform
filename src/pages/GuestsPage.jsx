import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchPill, Pagination, paginate } from '../components/ui/Bits';

function GuestDetail({ guest, onClose }) {
  const { activeBrand, brands } = useApp();
  const bookings = guest.bookings.filter((b) => b.brand === activeBrand);
  const credits = guest.credits || [];
  const balance = credits.reduce((s, c) => s + c.remaining, 0);

  return (
    <section className="page active">
      <div className="page-eyebrow"><span className="xlink" style={{ cursor: 'pointer' }} onClick={onClose}>Guests</span> / {guest.name}</div>
      <h1 className="page-title">{guest.name}</h1>

      <div className="stats-row">
        <div className="stat"><div className="num">{bookings.length}</div><div className="lbl">Bookings</div></div>
        <div className="stat"><div className="num">${balance}</div><div className="lbl">Credit balance</div></div>
      </div>

      <div className="section">
        <div className="section-title">Contact</div>
        <div className="card">
          <div className="row-between"><div className="row-label"><b>Email</b></div><span>{guest.email}</span></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Bookings</div>
        <table>
          <thead><tr><th>Reference</th><th>Brand</th></tr></thead>
          <tbody>
            {bookings.map((b) => <tr key={b.ref}><td>{b.ref}</td><td>{brands[b.brand]?.label}</td></tr>)}
          </tbody>
        </table>
        {bookings.length === 0 && <div className="empty">No bookings for this brand.</div>}
      </div>

      {credits.length > 0 && (
        <div className="section">
          <div className="section-title">Credits</div>
          <table>
            <thead><tr><th>Type</th><th>Issued</th><th style={{ textAlign: 'right' }}>Remaining</th></tr></thead>
            <tbody>
              {credits.map((c) => <tr key={c.id}><td>{c.type}</td><td>{c.issuedDate}</td><td style={{ textAlign: 'right' }}>${c.remaining}</td></tr>)}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function GuestsPage() {
  const { tenant, brand, activeBrand } = useApp();
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [openId, setOpenId] = useState(null);

  const guests = tenant.guests.filter((g) => g.bookings.some((b) => b.brand === activeBrand));
  const filtered = q ? guests.filter((g) => g.name.toLowerCase().includes(q.toLowerCase()) || g.email.toLowerCase().includes(q.toLowerCase()) || g.bookings.some((b) => b.ref.toLowerCase().includes(q.toLowerCase()))) : [];
  const { pageItems, totalPages, total } = paginate(filtered, page, 8);

  if (openId) {
    const guest = tenant.guests.find((g) => g.travelerId === openId);
    if (guest) return <GuestDetail guest={guest} onClose={() => setOpenId(null)} />;
    setOpenId(null);
  }

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Guests</h1>
      <div className="section-caption" style={{ marginTop: -14 }}>Search by name, email, phone, or booking ref.</div>

      <div className="filter-row">
        <SearchPill value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search guests or bookings" width={340} />
      </div>

      <table>
        <thead><tr><th>Guest</th><th>Email</th><th>Most recent booking</th><th style={{ textAlign: 'right' }}></th></tr></thead>
        <tbody>
          {pageItems.map((g) => (
            <tr key={g.travelerId} className="row-click" style={{ cursor: 'pointer' }} onClick={() => setOpenId(g.travelerId)}>
              <td>{g.name}</td>
              <td>{g.email}</td>
              <td>{g.bookings.filter((b) => b.brand === activeBrand).map((b) => b.ref).join(', ')}</td>
              <td style={{ textAlign: 'right' }}><button className="btn-text">View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {q === '' && <div className="empty">Start typing to search guests in this workspace.</div>}
      {q !== '' && filtered.length === 0 && <div className="empty">No guests match your search.</div>}
      <Pagination page={page} totalPages={totalPages} total={total} pageSize={8} onPage={setPage} />
    </section>
  );
}
