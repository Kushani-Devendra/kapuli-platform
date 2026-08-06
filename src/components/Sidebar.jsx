import { useState } from 'react';
import { useApp } from '../context/AppContext';

const TENANT_NAV = [
  { key: 'team', label: 'Team & Access', icon: <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /> },
  { key: 'notifications', label: 'Notifications', icon: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></> },
  { key: 'security', label: 'Security', icon: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></> },
  { key: 'guestcredits', label: 'Guest Credits', icon: <><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /><line x1="6" y1="15" x2="10" y2="15" /></> },
];

const BRAND_NAV = [
  { key: 'guests', label: 'Guests', icon: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></> },
  { key: 'profile', label: 'Profile', icon: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="M21 15l-5-5L5 21" /></> },
  { key: 'payments', label: 'Payments', icon: <><rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" /></> },
  { key: 'tripdefaults', label: 'Trip Defaults', icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></> },
  { key: 'bookingrules', label: 'Booking Rules', icon: <><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></> },
  { key: 'cancellation', label: 'Cancellation & Credits', icon: <><circle cx="12" cy="8" r="6" /><path d="M15.5 13.5L18 22l-6-3-6 3 2.5-8.5" /></> },
  { key: 'bookings', label: 'Bookings', icon: <><path d="M4 4h16v16H4z" /><path d="M4 9h16" /><path d="M9 4v16" /></> },
  { key: 'transactions', label: 'Transactions', icon: <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></> },
  { key: 'trips', label: 'Trips', icon: <path d="M3 11l19-9-9 19-2-8-8-2z" /> },
  { key: 'rooms', label: 'Rooms', icon: <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" /></> },
  { key: 'emailtemplates', label: 'Email Templates', icon: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 6 10-6" /></> },
];

const REQ_NAV = [
  { key: 'reqlibrary', label: 'Requirements Library', icon: <><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></> },
  { key: 'tripreq', label: 'Trip Requirements', icon: <><path d="M17.657 16.657L13.414 20.9a2 2 0 0 1-2.828 0l-4.243-4.243a8 8 0 1 1 11.314 0z" /><circle cx="12" cy="11" r="3" /></> },
  { key: 'compliance', label: 'Compliance Dashboard', icon: <><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></> },
];

function NavItem({ item, active, onClick, hidden }) {
  return (
    <div className={`nav-item${active ? ' active' : ''}${hidden ? ' hidden' : ''}`} onClick={onClick}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{item.icon}</svg>
      {item.label}
    </div>
  );
}

export default function Sidebar({ mobileOpen }) {
  const { page, goPage, activeBrand, switchBrand, brands } = useApp();
  const [wsOpen, setWsOpen] = useState(false);
  const [filterQ, setFilterQ] = useState('');
  const brand = brands[activeBrand];
  const brandShort = brand.label.split(' ')[0];

  const matches = (label) => !filterQ || label.toLowerCase().includes(filterQ.toLowerCase());

  return (
    <aside className={`sidebar${mobileOpen ? ' open' : ''}`}>
      <div className="sidebar-mark"><div className="mark">K</div><div className="word">Kapuli</div></div>

      <div className="workspace-wrap">
        <button className={`workspace-btn${wsOpen ? ' open' : ''}`} onClick={() => setWsOpen((v) => !v)}>
          <div className="workspace-dot" style={{ background: brand.color }}>{brand.short}</div>
          <div className="workspace-meta">
            <div className="wname">{brand.label}</div>
            <div className="wsub">Workspace</div>
          </div>
          <svg className="workspace-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><polyline points="6 9 12 15 18 9" /></svg>
        </button>
        <div className={`workspace-menu${wsOpen ? ' show' : ''}`}>
          {Object.entries(brands).map(([key, b]) => (
            <div key={key} className={`workspace-item${key === activeBrand ? ' active' : ''}`} onClick={() => { switchBrand(key); setWsOpen(false); }}>
              <div className="wi-dot" style={{ background: b.color }}>{b.short}</div>
              <div className="wi-name">{b.label}</div>
              <svg className="wi-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-scroll">
        <input type="text" placeholder="Search settings" value={filterQ} onChange={(e) => setFilterQ(e.target.value)}
          style={{ width: '100%', marginBottom: 10, padding: '8px 12px', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-full)', fontSize: 12.5 }} />

        <div className="nav-group">
          <div className="nav-group-label">Tenant settings</div>
          {TENANT_NAV.map((n) => matches(n.label) && <NavItem key={n.key} item={n} active={page === n.key} onClick={() => goPage(n.key)} />)}
        </div>

        <div className="nav-group">
          <div className="nav-group-label">{brandShort} settings</div>
          {BRAND_NAV.map((n) => matches(n.label) && <NavItem key={n.key} item={n} active={page === n.key} onClick={() => goPage(n.key)} />)}
        </div>

        <div className="nav-group">
          <div className="nav-group-label">{brandShort} · Pre-Trip Requirements</div>
          {REQ_NAV.map((n) => matches(n.label) && <NavItem key={n.key} item={n} active={page === n.key} onClick={() => goPage(n.key)} />)}
        </div>
      </div>
    </aside>
  );
}
