import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchPill, Pagination, paginate } from '../components/ui/Bits';

export default function GuestsPage() {
  const { tenant, brand, activeBrand, toast } = useApp();
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);

  const guests = tenant.guests.filter((g) => g.bookings.some((b) => b.brand === activeBrand));
  const filtered = q ? guests.filter((g) => g.name.toLowerCase().includes(q.toLowerCase()) || g.email.toLowerCase().includes(q.toLowerCase()) || g.bookings.some((b) => b.ref.toLowerCase().includes(q.toLowerCase()))) : [];
  const { pageItems, totalPages, total } = paginate(filtered, page, 8);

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
            <tr key={g.travelerId}>
              <td>{g.name}</td>
              <td>{g.email}</td>
              <td>{g.bookings.filter((b) => b.brand === activeBrand).map((b) => b.ref).join(', ')}</td>
              <td style={{ textAlign: 'right' }}><button className="btn-text" onClick={() => toast('Open guest profile — demo only')}>View</button></td>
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
