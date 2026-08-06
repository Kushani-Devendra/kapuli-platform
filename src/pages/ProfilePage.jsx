import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function ProfilePage() {
  const { brand, activeBrand, setBrands, toast } = useApp();
  const [form, setForm] = useState(brand.profile);
  useEffect(() => setForm(brand.profile), [activeBrand, brand.profile]);

  function save() {
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], profile: form } }));
    toast('Profile saved');
  }

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Profile</h1>

      <div className="section">
        <div className="section-title">Brand details</div>
        <div className="card">
          <div className="field-row">
            <div className="field"><label>Brand name</label><input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="field"><label>Website URL</label><input type="url" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} /></div>
          </div>
          <div className="field-row">
            <div className="field"><label>Admin email</label><input type="email" value={form.adminEmail} onChange={(e) => setForm({ ...form, adminEmail: e.target.value })} /></div>
            <div className="field"><label>Support email</label><input type="email" placeholder="Defaults to admin email" value={form.supportEmail} onChange={(e) => setForm({ ...form, supportEmail: e.target.value })} /></div>
          </div>
          <div className="field-row">
            <div className="field"><label>Phone number</label><input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div className="field"><label>Logo</label><button className="btn btn-secondary btn-sm" onClick={() => toast('Logo upload simulated')}>Upload logo</button></div>
          </div>
          <div style={{ textAlign: 'right' }}><button className="btn btn-primary btn-sm" onClick={save}>Save changes</button></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Localisation</div>
        <div className="card">
          <div className="field-row">
            <div className="field">
              <label>Base currency <svg className="lock" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg></label>
              <select disabled value={form.currency}><option>USD</option><option>EUR</option><option>GBP</option><option>AUD</option></select>
              <div className="hint">Locks after the first booking</div>
            </div>
            <div className="field">
              <label>Date format</label>
              <select value={form.dateFormat} onChange={(e) => setForm({ ...form, dateFormat: e.target.value })}>
                <option value="DD/MM/YYYY">DD/MM/YYYY</option><option value="MM/DD/YYYY">MM/DD/YYYY</option><option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>
            <div className="field">
              <label>Timezone</label>
              <select value={form.timezone} onChange={(e) => setForm({ ...form, timezone: e.target.value })}>
                <option>America/New_York</option><option>America/Los_Angeles</option><option>America/Chicago</option><option>Europe/London</option><option>Asia/Colombo</option><option>Australia/Sydney</option>
              </select>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}><button className="btn btn-primary btn-sm" onClick={save}>Save changes</button></div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Policies</div>
        <div className="card">
          <div className="field"><label>Terms &amp; conditions URL</label><input type="url" value={form.tcUrl} onChange={(e) => setForm({ ...form, tcUrl: e.target.value })} /></div>
          <div style={{ textAlign: 'right' }}><button className="btn btn-primary btn-sm" onClick={save}>Save changes</button></div>
        </div>
      </div>
    </section>
  );
}
