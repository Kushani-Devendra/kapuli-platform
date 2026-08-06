import { useApp } from '../context/AppContext';

export default function NotificationsPage() {
  const { tenant } = useApp();
  return (
    <section className="page active">
      <div className="page-eyebrow">Tenant settings</div>
      <h1 className="page-title">Notifications</h1>
      <div className="section-caption" style={{ marginTop: -14 }}>Who gets notified for each event</div>
      <table>
        <thead><tr><th style={{ width: '38%' }}>Event</th><th>Recipients</th></tr></thead>
        <tbody>
          {tenant.notifications.map((n) => (
            <tr key={n.label}><td>{n.label}</td><td>{n.recipients.join(', ')}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
