import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Modal from './ui/Modal';
import { PillBadge } from './ui/Bits';
import { ADMIN_TENANTS, ADMIN_ACCOUNTS } from '../data/mockData';

export default function AdminApp() {
  const { session, setAdminAccessingTenant, signOut, toast } = useApp();
  const [tenants, setTenants] = useState(ADMIN_TENANTS);
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({ operatorname: '', owneremail: '', brands: '', tier: 'Boutique' });

  function submitNewTenant() {
    if (!form.operatorname.trim() || !form.owneremail.trim()) { toast('Operator name and owner email are required'); return; }
    setTenants((t) => [...t, { id: 'ten' + (t.length + 1), operator: form.operatorname, brands: form.brands || form.operatorname, tier: form.tier, ownerEmail: form.owneremail }]);
    setShowNew(false);
    setForm({ operatorname: '', owneremail: '', brands: '', tier: 'Boutique' });
    toast('Tenant created');
  }

  return (
    <div style={{ background: 'var(--gray-50)', minHeight: '100vh' }}>
      <div className="topbar" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="mark" style={{ width: 28, height: 28, borderRadius: 'var(--radius-sm)', background: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#fff', fontSize: 14 }}>K</div>
          <div style={{ fontWeight: 700, fontSize: 15.5 }}>Kapuli Admin</div>
          <span className="pill-badge no" style={{ textTransform: 'none' }}>Nimi super admin</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="avatar" title={session?.name}>DR</div>
          <button className="icon-btn" title="Sign out" onClick={signOut}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
          </button>
        </div>
      </div>

      <div className="content" style={{ maxWidth: 820 }}>
        <div className="page-eyebrow">Kapuli admin backend</div>
        <div className="row-between" style={{ padding: '0 0 4px 0' }}>
          <h1 className="page-title" style={{ marginBottom: 0 }}>Tenants</h1>
          <button className="btn btn-primary btn-sm" onClick={() => setShowNew(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" width="14" height="14"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
            New tenant
          </button>
        </div>
        <p className="section-caption" style={{ marginTop: 6 }}>Operator workspaces on Kapuli. Access is temporary during onboarding.</p>
        <table style={{ marginBottom: 28 }}>
          <thead><tr><th>Operator</th><th>Brands</th><th>Tier</th><th>Owner email</th><th style={{ textAlign: 'right' }}></th></tr></thead>
          <tbody>
            {tenants.map((t) => (
              <tr key={t.id} className="row-click">
                <td>{t.operator}</td>
                <td>{t.brands}</td>
                <td><PillBadge kind="yes">{t.tier}</PillBadge></td>
                <td>{t.ownerEmail}</td>
                <td style={{ textAlign: 'right' }}>
                  <button className="btn-text" onClick={() => { setAdminAccessingTenant(true); toast('Accessing ' + t.operator); }}>Access</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h1 className="page-title" style={{ fontSize: 19 }}>Super Admin Accounts</h1>
        <p className="section-caption" style={{ marginTop: -10 }}>The only accounts with admin access. Not tied to any operator.</p>
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Authentication</th><th>Access</th></tr></thead>
          <tbody>
            {ADMIN_ACCOUNTS.map((a) => (
              <tr key={a.email}><td>{a.name}</td><td>{a.email}</td><td>{a.auth}</td><td><PillBadge kind="yes">{a.access}</PillBadge></td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal show={showNew} onClose={() => setShowNew(false)} title="New tenant"
        foot={<>
          <button className="btn btn-secondary" onClick={() => setShowNew(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={submitNewTenant}>Create tenant</button>
        </>}>
        <div className="field"><label>Operator name</label><input type="text" placeholder="e.g. Wanderlust Adventures" value={form.operatorname} onChange={(e) => setForm({ ...form, operatorname: e.target.value })} /></div>
        <div className="field"><label>Owner email</label><input type="email" placeholder="owner@example.com" value={form.owneremail} onChange={(e) => setForm({ ...form, owneremail: e.target.value })} /></div>
        <div className="field"><label>Brand(s) — comma separated</label><input type="text" placeholder="e.g. Wanderlust Trips" value={form.brands} onChange={(e) => setForm({ ...form, brands: e.target.value })} /><div className="hint">Each brand gets its own isolated workspace.</div></div>
        <div className="field"><label>Tier</label>
          <select value={form.tier} onChange={(e) => setForm({ ...form, tier: e.target.value })}>
            <option value="Boutique">Boutique</option>
            <option value="Enterprise">Enterprise</option>
          </select>
        </div>
      </Modal>
    </div>
  );
}
