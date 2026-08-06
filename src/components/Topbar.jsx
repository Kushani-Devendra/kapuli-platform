import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Topbar({ onMenu }) {
  const { session, signOut } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button className="icon-btn" style={{ display: 'none' }} id="mobileMenuBtn" onClick={onMenu}>≡</button>
        <div className="search-pill">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          <input type="text" placeholder="Search settings" />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, position: 'relative' }}>
        <div className="account-menu-wrap">
          <div className="avatar" title={session?.name} style={{ cursor: 'pointer' }} onClick={() => setMenuOpen((v) => !v)}>
            {(session?.name || 'DA').split(' ').map((s) => s[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div className={`account-menu${menuOpen ? ' show' : ''}`}>
            <div className="who"><div className="nm">{session?.name}</div><div className="em">{session?.email}</div></div>
            <button onClick={signOut}>Sign out</button>
          </div>
        </div>
      </div>
    </div>
  );
}
