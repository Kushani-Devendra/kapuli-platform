import { PillBadge } from '../components/ui/Bits';

export default function SecurityPage() {
  return (
    <section className="page active">
      <div className="page-eyebrow">Tenant settings</div>
      <h1 className="page-title">Security</h1>
      <div className="card">
        <div className="row-between"><div className="row-label"><b>Session timeout</b><span>Inactivity before re-login is required</span></div><PillBadge>8 hours</PillBadge></div>
        <div className="row-between"><div className="row-label"><b>Failed login lockout</b><span>Attempts allowed before a temporary lock</span></div><PillBadge>5 attempts · 15 min</PillBadge></div>
        <div className="row-between"><div className="row-label"><b>Password reset link expiry</b><span>How long a reset link stays valid</span></div><PillBadge>60 minutes</PillBadge></div>
      </div>
      <div className="section-caption">Not configurable yet.</div>
    </section>
  );
}
