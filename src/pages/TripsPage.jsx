import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchPill, Pagination, paginate, StatusDot } from '../components/ui/Bits';

const STATUS_MAP = { published: 'active', draft: 'pending', inactive: 'deactivated' };

function EditorNav({ tab, setTab }) {
  const items = [
    { key: 'overview', label: 'Overview' },
    { key: 'departures', label: 'Departures' },
  ];
  return (
    <div className="tabs">
      {items.map((i) => (
        <div key={i.key} className={`tab${tab === i.key ? ' active' : ''}`} style={{ cursor: 'pointer' }} onClick={() => setTab(i.key)}>{i.label}</div>
      ))}
    </div>
  );
}

function TripEditor({ trip, onClose }) {
  const { activeBrand, setBrands, toast } = useApp();
  const [tab, setTab] = useState('overview');
  const [form, setForm] = useState(trip);
  const [addingDep, setAddingDep] = useState(false);
  const [depForm, setDepForm] = useState({ name: '', price: '', status: 'open' });

  function patch(field, value) { setForm((f) => ({ ...f, [field]: value })); }

  function save() {
    setBrands((b) => ({
      ...b,
      [activeBrand]: { ...b[activeBrand], trips: b[activeBrand].trips.map((t) => (t.id === form.id ? form : t)) },
    }));
    toast('Trip saved');
  }

  function addDeparture() {
    if (!depForm.name) return;
    const id = 'd' + Math.random().toString(36).slice(2, 7);
    const departure = { id, name: depForm.name, price: +depForm.price || 0, status: depForm.status, travelers: [] };
    setForm((f) => ({ ...f, departures: [...f.departures, departure] }));
    setDepForm({ name: '', price: '', status: 'open' });
    setAddingDep(false);
  }

  return (
    <section className="page active">
      <div className="page-eyebrow"><span className="xlink" style={{ cursor: 'pointer' }} onClick={onClose}>Trips</span> / {form.name || 'Untitled'}</div>
      <h1 className="page-title">{form.name || 'Untitled trip'}</h1>

      <EditorNav tab={tab} setTab={setTab} />

      {tab === 'overview' && (
        <div className="section">
          <div className="card">
            <div className="field-row">
              <div className="field"><label>Name</label><input type="text" value={form.name} onChange={(e) => patch('name', e.target.value)} /></div>
              <div className="field"><label>Type</label>
                <select value={form.tripType} onChange={(e) => patch('tripType', e.target.value)}>
                  <option value="standard">Standard</option>
                  <option value="onetime">One-time</option>
                  <option value="extension">Extension</option>
                </select>
              </div>
            </div>
            <div className="field-row">
              <div className="field"><label>Status</label>
                <select value={form.publishStatus} onChange={(e) => patch('publishStatus', e.target.value)}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="field"><label>Duration</label><div className="suffix-input"><input type="number" value={form.duration} onChange={(e) => patch('duration', +e.target.value)} /><span className="suffix-tag">days</span></div></div>
              <div className="field"><label>Base price</label><div className="suffix-input"><span className="suffix-tag" style={{ borderRadius: 'var(--radius-md) 0 0 var(--radius-md)', borderRight: 'none' }}>$</span><input type="number" value={form.basePrice} onChange={(e) => patch('basePrice', +e.target.value)} style={{ borderRadius: '0 var(--radius-md) var(--radius-md) 0' }} /></div></div>
            </div>
            <div className="field">
              <label>Summary</label>
              <input type="text" value={form.shortDescription} onChange={(e) => patch('shortDescription', e.target.value)} placeholder="One line describing this trip" />
            </div>
            <div style={{ textAlign: 'right', marginTop: 6 }}><button className="btn btn-primary btn-sm" onClick={save}>Save</button></div>
          </div>
        </div>
      )}

      {tab === 'departures' && (
        <div className="section">
          <div className="row-between" style={{ padding: '0 0 12px 0' }}>
            <div className="section-title" style={{ marginBottom: 0 }}>Departures</div>
            <button className="btn btn-secondary btn-sm" onClick={() => setAddingDep((v) => !v)}>{addingDep ? 'Cancel' : 'Add departure'}</button>
          </div>

          {addingDep && (
            <div className="card" style={{ marginBottom: 10 }}>
              <div className="field-row">
                <div className="field"><label>Name</label><input type="text" value={depForm.name} onChange={(e) => setDepForm({ ...depForm, name: e.target.value })} placeholder="e.g. June 2026" /></div>
                <div className="field"><label>Price</label><input type="number" value={depForm.price} onChange={(e) => setDepForm({ ...depForm, price: e.target.value })} /></div>
                <div className="field"><label>Status</label>
                  <select value={depForm.status} onChange={(e) => setDepForm({ ...depForm, status: e.target.value })}>
                    <option value="open">Open</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}><button className="btn btn-primary btn-sm" onClick={addDeparture}>Add</button></div>
            </div>
          )}

          <table>
            <thead><tr><th>Departure</th><th>Price</th><th>Status</th><th>Travelers</th></tr></thead>
            <tbody>
              {form.departures.map((d) => (
                <tr key={d.id}><td>{d.name}</td><td>${d.price}</td><td><StatusDot status={d.status === 'open' ? 'active' : 'deactivated'}>{d.status}</StatusDot></td><td>{d.travelers.length}</td></tr>
              ))}
            </tbody>
          </table>
          {form.departures.length === 0 && <div className="empty">No departures yet.</div>}
        </div>
      )}
    </section>
  );
}

export default function TripsPage() {
  const { brand, activeBrand, setBrands, toast } = useApp();
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [editingId, setEditingId] = useState(null);

  const trips = brand.trips.filter((t) => {
    const matchQ = !q || t.name.toLowerCase().includes(q.toLowerCase());
    const matchS = statusFilter === 'all' || t.publishStatus === statusFilter;
    return matchQ && matchS;
  });
  const { pageItems, totalPages, total } = paginate(trips, page, 10);

  function addTrip() {
    const id = 't' + Math.random().toString(36).slice(2, 7);
    const newTrip = { id, name: 'New trip', tripType: 'standard', publishStatus: 'draft', shortDescription: '', duration: 7, destinations: [], basePrice: 0, tags: [], tripRequirements: [], departures: [] };
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], trips: [...b[activeBrand].trips, newTrip] } }));
    setEditingId(id);
  }

  if (editingId) {
    const trip = brand.trips.find((t) => t.id === editingId);
    if (trip) return <TripEditor trip={trip} onClose={() => setEditingId(null)} />;
    setEditingId(null);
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

      <div className="filter-row" style={{ marginTop: 18 }}>
        <SearchPill value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search trips" width={260} />
        <select className="pill-select" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="all">All statuses</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <table>
        <thead><tr><th>Trip</th><th>Type</th><th>Departures</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {pageItems.map((t) => (
            <tr key={t.id} className="row-click" style={{ cursor: 'pointer' }} onClick={() => setEditingId(t.id)}>
              <td>{t.name}</td>
              <td>{t.tripType}</td>
              <td>{t.departures.length}</td>
              <td><StatusDot status={STATUS_MAP[t.publishStatus] || 'deactivated'}>{t.publishStatus}</StatusDot></td>
              <td style={{ textAlign: 'right' }}><button className="btn-text">Open</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {trips.length === 0 && <div className="empty">No trips match your search.</div>}
      <Pagination page={page} totalPages={totalPages} total={total} pageSize={10} onPage={setPage} />
    </section>
  );
}
