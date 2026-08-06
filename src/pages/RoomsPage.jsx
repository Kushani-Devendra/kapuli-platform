import { useApp } from '../context/AppContext';
import { PillBadge } from '../components/ui/Bits';

export default function RoomsPage() {
  const { brand, activeBrand, setBrands, toast } = useApp();

  function addRoom() {
    const id = 'pr' + Math.random().toString(36).slice(2, 7);
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], rooms: [...b[activeBrand].rooms, { id, name: 'New room', type: 'single', capacity: 1, basePrice: 0 }] } }));
    toast('Room created');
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
      <div className="section-caption" style={{ marginTop: 6 }}>Rooms are created once, then assigned to departures as needed.</div>
      <table>
        <thead><tr><th>Room</th><th>Type</th><th>Capacity</th><th>Base price</th><th style={{ textAlign: 'right' }}></th></tr></thead>
        <tbody>
          {brand.rooms.map((r) => (
            <tr key={r.id}><td>{r.name}</td><td>{r.type}</td><td>{r.capacity}</td><td>${r.basePrice}</td><td style={{ textAlign: 'right' }}><button className="btn-text" onClick={() => toast('Edit room — demo only')}>Edit</button></td></tr>
          ))}
        </tbody>
      </table>
      {brand.rooms.length === 0 && <div className="empty">No rooms in the catalog yet.</div>}

      <div className="row-between" style={{ marginTop: 34, padding: 0 }}>
        <div className="section-title" style={{ marginBottom: 0 }}>Generated Room Inventories</div>
      </div>
      <div className="section-caption" style={{ marginTop: 4 }}>Read-only. Manage from each departure's Rooming tab.</div>
      <table>
        <thead><tr><th>Trip</th><th>Departure</th><th>Status</th><th style={{ textAlign: 'right' }}></th></tr></thead>
        <tbody>
          {brand.roomInventories.map((ri) => {
            const trip = brand.trips.find((t) => t.id === ri.tripId);
            const dep = trip?.departures.find((d) => d.id === ri.departureId);
            return <tr key={ri.id}><td>{trip?.name || '—'}</td><td>{dep?.name || '—'}</td><td><PillBadge kind="yes">{ri.status}</PillBadge></td><td style={{ textAlign: 'right' }}><button className="btn-text" onClick={() => toast('View inventory — demo only')}>View</button></td></tr>;
          })}
        </tbody>
      </table>
      {brand.roomInventories.length === 0 && <div className="empty">No room inventories generated yet for this brand.</div>}
    </section>
  );
}
