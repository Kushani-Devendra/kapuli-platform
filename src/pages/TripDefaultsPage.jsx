import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function TripDefaultsPage() {
  const { brand, activeBrand, setBrands, toast } = useApp();
  const [form, setForm] = useState(brand.trip);
  useEffect(() => setForm(brand.trip), [activeBrand, brand.trip]);

  function save() {
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], trip: form } }));
    toast('Trip defaults saved');
  }

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Trip Defaults</h1>

      <div className="section">
        <div className="section-title">Payment schedule</div>
        <div className="card">
          <div className="field-row">
            <div className="field"><label>Balance payment deadline</label><div className="suffix-input"><input type="number" value={form.balanceDeadline} onChange={(e) => setForm({ ...form, balanceDeadline: +e.target.value })} /><span className="suffix-tag">days before departure</span></div></div>
            <div className="field"><label>Deposit auto-cancellation window</label><div className="suffix-input"><input type="number" value={form.depositWindow} onChange={(e) => setForm({ ...form, depositWindow: +e.target.value })} /><span className="suffix-tag">days from registration</span></div></div>
          </div>
          <div style={{ textAlign: 'right' }}><button className="btn btn-primary btn-sm" onClick={save}>Save changes</button></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Pre-trip email reminders</div>
        <div className="card">
          <div className="field-row">
            <div className="field"><label>First reminder</label><div className="suffix-input"><input type="number" value={form.reminder1} onChange={(e) => setForm({ ...form, reminder1: +e.target.value })} /><span className="suffix-tag">days before</span></div></div>
            <div className="field"><label>Second reminder</label><div className="suffix-input"><input type="number" value={form.reminder2} onChange={(e) => setForm({ ...form, reminder2: +e.target.value })} /><span className="suffix-tag">days before</span></div></div>
            <div className="field"><label>Third reminder</label><div className="suffix-input"><input type="number" value={form.reminder3} onChange={(e) => setForm({ ...form, reminder3: +e.target.value })} /><span className="suffix-tag">days before</span></div></div>
          </div>
          <div style={{ textAlign: 'right' }}><button className="btn btn-primary btn-sm" onClick={save}>Save changes</button></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Near-departure warning</div>
        <div className="card">
          <div className="field" style={{ maxWidth: 260 }}>
            <label>Warning threshold</label>
            <div className="suffix-input"><input type="number" value={form.warnThreshold} onChange={(e) => setForm({ ...form, warnThreshold: +e.target.value })} /><span className="suffix-tag">days before departure</span></div>
          </div>
          <div style={{ textAlign: 'right' }}><button className="btn btn-primary btn-sm" onClick={save}>Save changes</button></div>
        </div>
      </div>
    </section>
  );
}
