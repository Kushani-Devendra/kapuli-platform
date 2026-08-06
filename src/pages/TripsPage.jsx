import { useState, Fragment } from 'react';
import { useApp } from '../context/AppContext';
import { SearchPill, Pagination, paginate, PillBadge } from '../components/ui/Bits';

export default function TripsPage() {
  const { brand, activeBrand, setBrands, toast } = useApp();
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState(null);

  const trips = brand.trips.filter((t) => {
    const matchQ = !q || t.name.toLowerCase().includes(q.toLowerCase());
    const matchS = statusFilter === 'all' || t.publishStatus === statusFilter;
    return matchQ && matchS;
  });
  const { pageItems, totalPages, total } = paginate(trips, page, 10);

  function addTrip() {
    const id = 't' + (Math.random().toString(36).slice(2, 7));
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], trips: [...b[activeBrand].trips, { id, name: 'New trip', tripType: 'standard', publishStatus: 'draft', shortDescription: '', duration: 7, destinations: [], basePrice: 0, tags: [], tripRequirements: [], departures: [] }] } }));
    toast('Trip created');
  }

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <div className="row-between" style={{ padding: '0 0 4px 0' }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>Trips</h1>
        <button className="btn btn-primary" onClick={addTrip}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" width="14" height="14"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          New trip
        </button>
      </div>
      <div className="section-caption" style={{ marginTop: 6 }}>Manage trips, itineraries, and departures.</div>

      <div className="filter-row">
        <SearchPill value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search trips" width={260} />
        <select className="pill-select" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="all">All statuses</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <table>
        <thead><tr><th>Trip</th><th>Type</th><th>Destinations</th><th>Departures</th><th>Status</th><th style={{ textAlign: 'right' }}></th></tr></thead>
        <tbody>
          {pageItems.map((t) => (
            <Fragment key={t.id}>
              <tr className="row-click" onClick={() => setExpanded(expanded === t.id ? null : t.id)}>
                <td>{t.name}</td>
                <td>{t.tripType}</td>
                <td>{t.destinations.join(', ')}</td>
                <td>{t.departures.length}</td>
                <td><PillBadge kind={t.publishStatus === 'published' ? 'yes' : 'no'}>{t.publishStatus}</PillBadge></td>
                <td style={{ textAlign: 'right' }}><button className="btn-text">{expanded === t.id ? 'Hide' : 'View'}</button></td>
              </tr>
              {expanded === t.id && (
                <tr>
                  <td colSpan={6} style={{ background: 'var(--gray-50)' }}>
                    <div style={{ padding: '10px 6px' }}>
                      <div style={{ fontSize: 12.5, color: 'var(--ink-soft)', marginBottom: 8 }}>{t.shortDescription}</div>
                      <div style={{ fontSize: 12, color: 'var(--ink-faint)', marginBottom: 8 }}>Base price ${t.basePrice} · Duration {t.duration} days · Requirements: {t.tripRequirements.length}</div>
                      <b style={{ fontSize: 12.5 }}>Departures</b>
                      <table style={{ marginTop: 6 }}>
                        <thead><tr><th>Departure</th><th>Price</th><th>Status</th><th>Travelers</th></tr></thead>
                        <tbody>
                          {t.departures.map((d) => (
                            <tr key={d.id}><td>{d.name}</td><td>${d.price}</td><td><PillBadge kind={d.status === 'open' ? 'yes' : 'no'}>{d.status}</PillBadge></td><td>{d.travelers.length}</td></tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
      {trips.length === 0 && <div className="empty">No trips match your search.</div>}
      <Pagination page={page} totalPages={totalPages} total={total} pageSize={10} onPage={setPage} />
    </section>
  );
}
