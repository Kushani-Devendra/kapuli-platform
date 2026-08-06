import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchPill, Copyable, PillBadge, StatusDot } from '../components/ui/Bits';
import Modal from '../components/ui/Modal';
import { initials } from '../data/mockData';

export default function TeamPage() {
  const { tenant, setTenant, toast } = useApp();
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loginMethod, setLoginMethod] = useState(tenant.loginMethod);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');

  const members = tenant.members;
  const active = members.filter((m) => m.status === 'active').length;
  const pending = members.filter((m) => m.status === 'pending').length;
  const owners = members.filter((m) => m.isOwner && m.status === 'active').length;
  const activeOwners = owners;

  const filtered = members.filter((m) => {
    const matchQ = m.name.toLowerCase().includes(q.toLowerCase()) || m.email.toLowerCase().includes(q.toLowerCase());
    const matchS = statusFilter === 'all' || m.status === statusFilter;
    return matchQ && matchS;
  });

  function updateMembers(fn) {
    setTenant((t) => ({ ...t, members: fn([...t.members]) }));
  }
  function resendInvite(i) {
    updateMembers((ms) => { ms[i] = { ...ms[i], sentDaysAgo: 0 }; return ms; });
    toast('Invitation resent');
  }
  function cancelInvite(i) {
    updateMembers((ms) => { ms.splice(i, 1); return ms; });
    toast('Invitation cancelled');
  }
  function toggleMember(i) {
    updateMembers((ms) => { ms[i] = { ...ms[i], status: ms[i].status === 'active' ? 'deactivated' : 'active' }; return ms; });
    toast('Member status updated');
  }
  function sendInvite() {
    if (!inviteEmail.trim()) { toast('Enter an email address'); return; }
    updateMembers((ms) => [...ms, { name: inviteEmail.split('@')[0], email: inviteEmail, lastLogin: '—', status: 'pending', isOwner: false, isSelf: false, sentDaysAgo: 0 }]);
    setShowInvite(false);
    setInviteEmail('');
    toast('Invitation sent');
  }

  return (
    <section className="page active">
      <div className="page-eyebrow">Tenant settings</div>
      <h1 className="page-title">Team &amp; Access</h1>

      <div className="stats-row">
        <div className="stat"><div className="num">{active}</div><div className="lbl">Active members</div></div>
        <div className="stat"><div className="num">{pending}</div><div className="lbl">Pending invitations</div></div>
        <div className="stat"><div className="num">{owners}</div><div className="lbl">Owners</div></div>
      </div>

      <div className="filter-row">
        <SearchPill value={q} onChange={setQ} placeholder="Search name or email" width={260} />
        <select className="pill-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="deactivated">Deactivated</option>
        </select>
        <div className="spacer" />
        <select className="pill-select" value={loginMethod} onChange={(e) => { setLoginMethod(e.target.value); setTenant((t) => ({ ...t, loginMethod: e.target.value })); }}>
          <option value="google">Sign-in: Google SSO</option>
          <option value="password">Sign-in: Email &amp; password</option>
        </select>
        <button className="btn btn-primary" onClick={() => setShowInvite(true)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" width="14" height="14"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          Invite user
        </button>
      </div>
      <div className="section-caption">
        {loginMethod === 'google' ? 'New members sign in with Google Workspace — no temporary password issued.' : 'New members receive a temporary password and reset it on first login.'}
      </div>

      <table>
        <thead><tr><th style={{ width: '34%' }}>Member</th><th>Last active</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
        <tbody>
          {filtered.map((m) => {
            const i = members.indexOf(m);
            const isLastOwner = m.isOwner && m.status === 'active' && activeOwners <= 1;
            const disableToggle = m.isSelf || isLastOwner;
            return (
              <tr key={m.email}>
                <td>
                  <div className="name-cell">
                    <div className="user-avatar">{initials(m.name)}</div>
                    <div>
                      <div className="nm">{m.name}{m.isOwner && <PillBadge kind="owner"> Owner</PillBadge>}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}><Copyable value={m.email} label="Email" /></div>
                    </div>
                  </div>
                </td>
                <td>{m.status === 'pending' ? '—' : m.lastLogin}</td>
                <td>
                  {m.status === 'pending'
                    ? <StatusDot status="pending">Pending · expires in {Math.max(7 - (m.sentDaysAgo || 0), 0)}d</StatusDot>
                    : m.status === 'active' ? <StatusDot status="active">Active</StatusDot> : <StatusDot status="deactivated">Deactivated</StatusDot>}
                </td>
                <td style={{ textAlign: 'right' }}>
                  {m.status === 'pending'
                    ? <>
                        <button className="btn-text" onClick={() => resendInvite(i)}>Resend</button>
                        <button className="btn-text danger" onClick={() => cancelInvite(i)}>Cancel</button>
                      </>
                    : <button className="btn-text" disabled={disableToggle} title={m.isSelf ? "You can't deactivate your own account" : (isLastOwner ? 'At least one active Owner is required' : '')}
                        onClick={() => toggleMember(i)}>{m.status === 'active' ? 'Deactivate' : 'Reactivate'}</button>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {filtered.length === 0 && <div className="empty">No members match your search.</div>}

      <Modal show={showInvite} onClose={() => setShowInvite(false)} title="Invite user"
        foot={<><button className="btn btn-secondary" onClick={() => setShowInvite(false)}>Cancel</button><button className="btn btn-primary" onClick={sendInvite}>Send invite</button></>}>
        <div className="field"><label>Email address</label><input type="email" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} placeholder="teammate@company.com" /></div>
      </Modal>
    </section>
  );
}
