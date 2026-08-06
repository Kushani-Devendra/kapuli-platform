import { useApp } from '../context/AppContext';

const EMAILS = [
  { id: 'welcome', name: 'Booking confirmation', trigger: 'Deposit paid', appliesTo: 'All bookings' },
  { id: 'balance-reminder', name: 'Balance due reminder', trigger: 'Balance deadline approaching', appliesTo: 'All bookings' },
  { id: 'waitlist', name: 'Waitlist spot available', trigger: 'A spot opens on a waitlisted departure', appliesTo: 'Waitlist entries' },
  { id: 'pretrip', name: 'Pre-trip requirement reminder', trigger: 'Reminder schedule (per trip/departure)', appliesTo: 'Trip requirements' },
  { id: 'cancellation', name: 'Cancellation confirmation', trigger: 'Booking cancelled', appliesTo: 'All bookings' },
  { id: 'completed', name: 'Trip complete / credit issued', trigger: 'Departure marked Completed', appliesTo: 'Loyalty credits' },
];

export default function EmailTemplatesPage() {
  const { brand, toast } = useApp();
  return (
    <section className="page active">
      <div className="page-eyebrow">{brand.label}</div>
      <h1 className="page-title">Email Templates</h1>
      <div className="section-caption" style={{ marginTop: -14 }}>Emails send automatically — nothing to fill in.</div>
      <table>
        <thead><tr><th>Email</th><th>Trigger</th><th>Applies to</th><th style={{ textAlign: 'right' }}></th></tr></thead>
        <tbody>
          {EMAILS.map((e) => (
            <tr key={e.id}><td>{e.name}</td><td>{e.trigger}</td><td>{e.appliesTo}</td><td style={{ textAlign: 'right' }}><button className="btn-text" onClick={() => toast('Preview — demo only')}>Preview</button></td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
