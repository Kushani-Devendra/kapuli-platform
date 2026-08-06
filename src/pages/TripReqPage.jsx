import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function TripReqPage() {
  const { brand, toast } = useApp();
  const [tripId, setTripId] = useState(brand.trips[0]?.id || '');
  useEffect(() => { if (!brand.trips.find((t) => t.id === tripId)) setTripId(brand.trips[0]?.id || ''); }, [brand, tripId]);
  const trip = brand.trips.find((t) => t.id === tripId);
  const [depId, setDepId] = useState('');
  useEffect(() => { setDepId(trip?.departures[0]?.id || ''); }, [trip]);
  const dep = trip?.departures.find((d) => d.id === depId);

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Trip Requirements</h1>

      <div className="filter-row">
        <select className="pill-select" value={tripId} onChange={(e) => setTripId(e.target.value)}>
          {brand.trips.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <select className="pill-select" value={depId} onChange={(e) => setDepId(e.target.value)}>
          {trip?.departures.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
      </div>

      <div className="section">
        <div className="section-title">Trip-level requirements</div>
        <div className="section-caption">Applies to all departures by default</div>
        <table>
          <thead><tr><th style={{ width: '26%' }}>Requirement</th><th>Input type</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
          <tbody>
            {trip?.tripRequirements.map((reqId) => {
              const req = brand.requirements.find((r) => r.id === reqId);
              if (!req) return null;
              return <tr key={reqId}><td>{req.name}</td><td>{req.inputType}</td><td style={{ textAlign: 'right' }}><button className="btn-text danger" onClick={() => toast('Remove — demo only')}>Remove</button></td></tr>;
            })}
          </tbody>
        </table>
      </div>

      <div className="section">
        <div className="section-title">Departure overrides — <span>{dep?.name}</span></div>
        <div className="section-caption">Overrides apply to this departure only</div>
        <div className="empty">No overrides configured for this departure.</div>
      </div>
    </section>
  );
}
