import { useApp } from '../context/AppContext';
import { Toggle } from '../components/ui/Bits';

export default function CancellationPage() {
  const { brand, activeBrand, setBrands, toast } = useApp();

  function toggleRow(list, id) {
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], [list]: b[activeBrand][list].map((r) => r.id === id ? { ...r, enabled: !r.enabled } : r) } }));
  }
  function patchAch(patch) {
    setBrands((b) => ({ ...b, [activeBrand]: { ...b[activeBrand], achDiscount: { ...b[activeBrand].achDiscount, ...patch } } }));
  }

  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Cancellation &amp; Credits</h1>
      <div className="section-caption" style={{ marginTop: -14 }}>Rules that automatically issue credit</div>

      <div className="section">
        <div className="section-title">Cancellation policy</div>
        <table>
          <thead><tr><th style={{ width: '20%' }}>Timing</th><th style={{ width: '26%' }}>Deposit</th><th style={{ width: '16%' }}>Balance (if paid)</th><th style={{ width: '10%' }}>Enabled</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
          <tbody>
            {brand.cancellation.map((c) => (
              <tr key={c.id}>
                <td>{c.timing}</td>
                <td>${c.deposit} — {c.depositLabel}</td>
                <td>{c.balance}</td>
                <td><Toggle checked={c.enabled} onChange={() => toggleRow('cancellation', c.id)} /></td>
                <td style={{ textAlign: 'right' }}><button className="btn-text" onClick={() => toast('Edit rule — demo only')}>Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="section-caption">Applies when a booking is cancelled</div>
      </div>

      <div className="section">
        <div className="section-title">Loyalty &amp; milestone credits</div>
        <table>
          <thead><tr><th style={{ width: '26%' }}>Credit type</th><th style={{ width: '14%' }}>Amount</th><th>Notes</th><th style={{ width: '10%' }}>Enabled</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
          <tbody>
            {brand.loyalty.map((l) => (
              <tr key={l.id}>
                <td>{l.type}</td><td>${l.amount}</td><td>{l.notes}</td>
                <td><Toggle checked={l.enabled} onChange={() => toggleRow('loyalty', l.id)} /></td>
                <td style={{ textAlign: 'right' }}><button className="btn-text" onClick={() => toast('Edit rule — demo only')}>Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="section-caption">Issued when a trip is marked complete</div>
      </div>

      <div className="section">
        <div className="section-title">Payment discounts</div>
        <div className="card">
          <div className="row-between">
            <div className="row-label"><b>ACH full-balance discount</b><span>Trigger: ACH payment settles · Condition: settled amount equals full outstanding balance</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div className="suffix-input" style={{ width: 110 }}><span className="suffix-tag" style={{ borderRight: 'none', borderRadius: 'var(--radius-sm) 0 0 var(--radius-sm)', borderLeft: '1px solid var(--gray-200)' }}>$</span><input type="number" min="0" style={{ borderRadius: '0 var(--radius-sm) var(--radius-sm) 0', borderLeft: 'none' }} value={brand.achDiscount.amount} onChange={(e) => patchAch({ amount: +e.target.value })} /></div>
              <Toggle checked={brand.achDiscount.enabled} onChange={(v) => patchAch({ enabled: v })} />
            </div>
          </div>
        </div>
        <div className="section-caption">Applied instantly at checkout — not added to credit balance</div>
      </div>
    </section>
  );
}
