import { useState, Fragment } from 'react';
import { useApp } from '../context/AppContext';
import { StatusDot } from '../components/ui/Bits';

export default function RoomsPage() {
  const { brand, activeBrand, setBrands, toast } = useApp();
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(null);

  function addRoom() {
    const id = 'pr' + Math.random().toString(36).slice(2, 7);
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], rooms: [...b[activeBrand].rooms, { id, name: 'New room', type: 'single', capacity: 1, basePrice: 0 }] } }));
    toast('Room created');
  }

  function openEdit(room) {
    setEditingId(room.id);
    setForm(room);
  }

  function save() {
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], rooms: b[activeBrand].rooms.map((r) => (r.id === form.id ? form : r)) } }));
    toast('Room saved');
    setEditingId(null);
  }

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <div className="row-between" style={{ padding: '0 0 4px 0' }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>Rooms</h1>
        <button className="btn btn-primary" onClick={addRoom}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" width="14" height="14"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          New room
        </button>
      </div>
      <table>
        <thead><tr><th>Room</th><th>Type</th><th>Capacity</th><th>Base price</th><th style={{ textAlign: 'right' }}></th></tr></thead>
        <tbody>
          {brand.rooms.map((r) => (
            <Fragment key={r.id}>
              <tr><td>{r.name}</td><td>{r.type}</td><td>{r.capacity}</td><td>${r.basePrice}</td><td style={{ textAlign: 'right' }}><button className="btn-text" onClick={() => openEdit(r)}>{editingId === r.id ? 'Close' : 'Edit'}</button></td></tr>
              {editingId === r.id && (
                <tr>
                  <td colSpan={5} style={{ background: 'var(--gray-50)' }}>
                    <div className="field-row" style={{ padding: '10px 6px' }}>
                      <div className="field"><label>Name</label><input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                      <div className="field"><label>Type</label>
                        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                          <option value="single">Single</option><option value="twin">Twin</option><option value="double">Double</option>
                        </select>
                      </div>
                      <div className="field"><label>Capacity</label><input type="number" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: +e.target.value })} /></div>
                      <div className="field"><label>Base price</label><input type="number" value={form.basePrice} onChange={(e) => setForm({ ...form, basePrice: +e.target.value })} /></div>
                    </div>
                    <div style={{ textAlign: 'right', padding: '0 6px 10px 6px' }}><button className="btn btn-primary btn-sm" onClick={save}>Save</button></div>
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
      {brand.rooms.length === 0 && <div className="empty">No rooms in the catalog yet.</div>}

      <div className="row-between" style={{ marginTop: 34, padding: 0 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>Room inventory</div>
      </div>
      <table>
        <thead><tr><th>Trip</th><th>Departure</th><th>Status</th></tr></thead>
        <tbody>
          {brand.roomInventories.map((ri) => {
            const trip = brand.trips.find((t) => t.id === ri.tripId);
            const dep = trip?.departures.find((d) => d.id === ri.departureId);
            return <tr key={ri.id}><td>{trip?.name || '—'}</td><td>{dep?.name || '—'}</td><td><StatusDot status={ri.status === 'published' ? 'active' : 'pending'}>{ri.status}</StatusDot></td></tr>;
          })}
        </tbody>
      </table>
      {brand.roomInventories.length === 0 && <div className="empty">No room inventories generated yet for this brand.</div>}
    </section>
  );
}
