import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Toggle } from '../components/ui/Bits';

export default function BookingRulesPage() {
  const { brand, activeBrand, setBrands, toast } = useApp();
  const [form, setForm] = useState(brand.booking);
  useEffect(() => setForm(brand.booking), [activeBrand, brand.booking]);

  function save() {
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], booking: form } }));
    toast('Booking rules saved');
  }

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Booking Rules</h1>

      <div className="section">
        <div className="section-title">Global rules</div>
        <div className="card">
          <div className="row-between"><div className="row-label"><b>Unpaid reservation auto-cancellation</b><span>Auto-cancels if unpaid</span></div><div className="suffix-input" style={{ width: 150 }}><input type="number" value={form.unpaidCancel} onChange={(e) => setForm({ ...form, unpaidCancel: +e.target.value })} /><span className="suffix-tag">days</span></div></div>
          <div className="row-between"><div className="row-label"><b>Minimum lead time before departure</b><span>Blocks late bookings</span></div><div className="suffix-input" style={{ width: 150 }}><input type="number" value={form.leadTime} onChange={(e) => setForm({ ...form, leadTime: +e.target.value })} /><span className="suffix-tag">days</span></div></div>
          <div className="row-between"><div className="row-label"><b>Maximum guests per booking</b><span>Primary + secondary combined</span></div><div className="suffix-input" style={{ width: 150 }}><input type="number" value={form.maxGuests} onChange={(e) => setForm({ ...form, maxGuests: +e.target.value })} /><span className="suffix-tag">guests</span></div></div>
          <div className="row-between"><div className="row-label"><b>Deposit required to confirm booking</b></div><Toggle checked={form.depositRequired} onChange={(v) => setForm({ ...form, depositRequired: v })} /></div>
          <div className="row-between"><div className="row-label"><b>Deposit amount</b><span>Per guest</span></div><div className="suffix-input" style={{ width: 150 }}><span className="suffix-tag" style={{ borderRight: 'none', borderRadius: 'var(--radius-sm) 0 0 var(--radius-sm)', borderLeft: '1px solid var(--gray-200)' }}>$</span><input type="number" min="0" style={{ borderRadius: '0 var(--radius-sm) var(--radius-sm) 0', borderLeft: 'none' }} value={form.depositAmount} onChange={(e) => setForm({ ...form, depositAmount: +e.target.value })} /></div></div>
          <div style={{ textAlign: 'right', marginTop: 14 }}><button className="btn btn-primary btn-sm" onClick={save}>Save changes</button></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Waitlist</div>
        <div className="card">
          <div className="row-between"><div className="row-label"><b>Enabled by default on new departures</b><span /></div><Toggle checked={form.waitlistDefault} onChange={(v) => setForm({ ...form, waitlistDefault: v })} /></div>
          <div className="row-between"><div className="row-label"><b>Booking link expiry</b><span>Time to book after notified</span></div><div className="suffix-input" style={{ width: 150 }}><input type="number" value={form.waitlistExpiry} onChange={(e) => setForm({ ...form, waitlistExpiry: +e.target.value })} /><span className="suffix-tag">hours</span></div></div>
          <div className="row-between"><div className="row-label"><b>Promotion order</b></div><span className="pill-badge no">FIFO · fixed</span></div>
          <div style={{ textAlign: 'right', marginTop: 14 }}><button className="btn btn-primary btn-sm" onClick={save}>Save changes</button></div>
        </div>
      </div>
    </section>
  );
}
