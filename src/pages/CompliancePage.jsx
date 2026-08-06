import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { SearchPill } from '../components/ui/Bits';

export default function CompliancePage() {
  const { brand } = useApp();
  const [tripId, setTripId] = useState(brand.trips[0]?.id || '');
  useEffect(() => { if (!brand.trips.find((t) => t.id === tripId)) setTripId(brand.trips[0]?.id || ''); }, [brand, tripId]);
  const trip = brand.trips.find((t) => t.id === tripId);
  const [depId, setDepId] = useState('');
  useEffect(() => { setDepId(trip?.departures[0]?.id || ''); }, [trip]);
  const dep = trip?.departures.find((d) => d.id === depId);
  const [q, setQ] = useState('');

  const travelers = (dep?.travelers || []).filter((t) => !q || (t.firstName + ' ' + t.lastName).toLowerCase().includes(q.toLowerCase()));
  const reqIds = trip?.tripRequirements || [];

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Compliance Dashboard</h1>

      <div className="filter-row">
        <select className="pill-select" value={tripId} onChange={(e) => setTripId(e.target.value)}>
          {brand.trips.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <select className="pill-select" value={depId} onChange={(e) => setDepId(e.target.value)}>
          {trip?.departures.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
      </div>

      <div className="stats-row">
        <div className="stat"><div className="num">{travelers.length}</div><div className="lbl">Travelers</div></div>
        <div className="stat"><div className="num">{travelers.filter((t) => reqIds.some((r) => t.reqs[r]?.status !== 'approved')).length}</div><div className="lbl">Incomplete</div></div>
      </div>

      <div className="filter-row">
        <SearchPill value={q} onChange={setQ} placeholder="Search name or booking ref" width={220} />
      </div>

      <table>
        <thead>
          <tr>
            <th>Traveler</th><th>Booking</th>
            {reqIds.map((rid) => {
              const req = brand.requirements.find((r) => r.id === rid);
              return <th key={rid}>{req?.name}</th>;
            })}
          </tr>
        </thead>
        <tbody>
          {travelers.map((t) => (
            <tr key={t.id}>
              <td>{t.firstName} {t.lastName}{t.isPrimary && ' (Primary)'}</td>
              <td>{t.bookingRef}</td>
              {reqIds.map((rid) => {
                const status = t.reqs[rid]?.status || 'not-started';
                return <td key={rid}><span className={`req-chip ${status}`} title={status}>{status === 'approved' ? '✓' : status === 'submitted' ? '…' : status === 'not-required' ? '—' : ''}</span></td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="section-caption" style={{ marginTop: 10 }}>Click a traveler to view their submissions</div>

      <div className="section" style={{ marginTop: 32 }}>
        <div className="section-title">Reminder send history</div>
        <table>
          <thead><tr><th style={{ width: '16%' }}>Sent</th><th style={{ width: '22%' }}>Trigger</th><th style={{ width: '16%' }}>Recipients</th><th>Outstanding requirements</th></tr></thead>
          <tbody>
            {(dep?.reminderHistory || []).map((h, i) => (
              <tr key={i}><td>{h.date}</td><td>{h.trigger}</td><td>{h.recipients}</td><td>{h.outstanding}</td></tr>
            ))}
          </tbody>
        </table>
        {(dep?.reminderHistory || []).length === 0 && <div className="empty">No reminders sent yet for this departure.</div>}
      </div>
    </section>
  );
}
