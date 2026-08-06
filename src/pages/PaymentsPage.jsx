import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StatusDot, Toggle } from '../components/ui/Bits';

export default function PaymentsPage() {
  const { brand, activeBrand, setBrands, toast } = useApp();
  const [tab, setTab] = useState('settings');
  const off = brand.offlineMethods;

  function patchBrand(patch) {
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], ...patch } }));
  }
  function patchOffline(key, patch) {
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], offlineMethods: { ...b[activeBrand].offlineMethods, [key]: { ...b[activeBrand].offlineMethods[key], ...patch } } } }));
  }

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Payments</h1>

      <div className="tabs">
        <div className={`tab${tab === 'settings' ? ' active' : ''}`} onClick={() => setTab('settings')}>Settings</div>
        <div className={`tab${tab === 'unmatched' ? ' active' : ''}`} onClick={() => setTab('unmatched')}>Unmatched Payments {brand.unmatchedPayments.length > 0 && <span className="pill-badge no">{brand.unmatchedPayments.length}</span>}</div>
      </div>

      {tab === 'settings' && (
        <div>
          <div className="section">
            <div className="section-title">Stripe integration</div>
            <div className="card">
              <div className="row-between">
                <div className="row-label"><b>Stripe account</b><span>All booking payments, balance charges and refunds flow through here</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <StatusDot status={brand.stripeConnected ? 'active' : 'deactivated'}>{brand.stripeConnected ? 'Connected' : 'Not connected'}</StatusDot>
                  <button className="btn btn-primary btn-sm" onClick={() => { patchBrand({ stripeConnected: !brand.stripeConnected }); toast(brand.stripeConnected ? 'Stripe disconnected' : 'Stripe connected'); }}>
                    {brand.stripeConnected ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="section">
            <div className="section-title">ACH / bank transfer</div>
            <div className="card">
              <div className="row-between">
                <div className="row-label"><b>Accept ACH payments</b><span>Processed via Stripe/Plaid · appears at Step 3 of guest registration</span></div>
                <Toggle checked={brand.achEnabled} onChange={(v) => patchBrand({ achEnabled: v })} />
              </div>
            </div>
          </div>

          <div className="section">
            <div className="section-title">Offline payment methods</div>
            <div className="section-caption" style={{ marginTop: -10 }}>Disabled methods won't show at checkout.</div>

            <div className="card">
              <div className="row-between">
                <div className="row-label"><b>Mailed cheque</b><span>Informational only — the operator records receipt manually</span></div>
                <Toggle checked={off.cheque.enabled} onChange={(v) => patchOffline('cheque', { enabled: v })} />
              </div>
              <div className="field-row" style={{ marginTop: 14 }}>
                <div className="field"><label>Payee name</label><input type="text" value={off.cheque.payee} onChange={(e) => patchOffline('cheque', { payee: e.target.value })} /></div>
                <div className="field"><label>Street address</label><input type="text" value={off.cheque.street} onChange={(e) => patchOffline('cheque', { street: e.target.value })} /></div>
              </div>
              <div className="field-row">
                <div className="field"><label>City</label><input type="text" value={off.cheque.city} onChange={(e) => patchOffline('cheque', { city: e.target.value })} /></div>
                <div className="field"><label>Region / province</label><input type="text" value={off.cheque.region} onChange={(e) => patchOffline('cheque', { region: e.target.value })} /></div>
                <div className="field"><label>Postal code</label><input type="text" value={off.cheque.postal} onChange={(e) => patchOffline('cheque', { postal: e.target.value })} /></div>
                <div className="field"><label>Country</label><input type="text" value={off.cheque.country} onChange={(e) => patchOffline('cheque', { country: e.target.value })} /></div>
              </div>
            </div>

            <div className="card">
              <div className="row-between">
                <div className="row-label"><b>Bank wire transfer</b><span>Inline bank details aren't shown — the guest is directed to contact the operator</span></div>
                <Toggle checked={off.wire.enabled} onChange={(v) => patchOffline('wire', { enabled: v })} />
              </div>
              <div className="field" style={{ marginTop: 14 }}><label>Contact link or email shown to guest</label><input type="text" value={off.wire.contact} onChange={(e) => patchOffline('wire', { contact: e.target.value })} /></div>
            </div>

            <div className="card">
              <div className="row-between">
                <div className="row-label"><b>Interac e-transfer</b><span>Flagged Canada-only by default, not hard-restricted to Canadian brands</span></div>
                <Toggle checked={off.etransfer.enabled} onChange={(v) => patchOffline('etransfer', { enabled: v })} />
              </div>
              <div className="field-row" style={{ marginTop: 14 }}>
                <div className="field"><label>Recipient email address</label><input type="text" value={off.etransfer.email} onChange={(e) => patchOffline('etransfer', { email: e.target.value })} /></div>
              </div>
              <div className="field"><label>Non-USD conversion disclosure text</label><input type="text" value={off.etransfer.disclosure} onChange={(e) => patchOffline('etransfer', { disclosure: e.target.value })} /><div className="hint">Enter the USD-equivalent rate you used.</div></div>
            </div>
          </div>
        </div>
      )}

      {tab === 'unmatched' && (
        <div>
          <div className="section-caption" style={{ marginTop: 0, marginBottom: 14 }}>Payments that couldn't be matched to a booking.</div>
          <table>
            <thead><tr><th>Stripe reference</th><th>Amount</th><th>Date</th><th>Guest (best guess)</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {brand.unmatchedPayments.map((p, i) => (
                <tr key={i}>
                  <td>{p.stripeRef}</td><td>${p.amount}</td><td>{p.date}</td><td>{p.guestGuess}</td>
                  <td style={{ textAlign: 'right' }}><button className="btn-text" onClick={() => toast('Reconcile — demo only')}>Reconcile</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {brand.unmatchedPayments.length === 0 && <div className="empty">No unmatched payments for this brand.</div>}
        </div>
      )}
    </section>
  );
}
