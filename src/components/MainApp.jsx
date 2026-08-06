import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import TeamPage from '../pages/TeamPage';
import PaymentsPage from '../pages/PaymentsPage';
import NotificationsPage from '../pages/NotificationsPage';
import SecurityPage from '../pages/SecurityPage';
import GuestCreditsPage from '../pages/GuestCreditsPage';
import GuestsPage from '../pages/GuestsPage';
import ProfilePage from '../pages/ProfilePage';
import TripDefaultsPage from '../pages/TripDefaultsPage';
import BookingRulesPage from '../pages/BookingRulesPage';
import CancellationPage from '../pages/CancellationPage';
import BookingsPage from '../pages/BookingsPage';
import TransactionsPage from '../pages/TransactionsPage';
import TripsPage from '../pages/TripsPage';
import RoomsPage from '../pages/RoomsPage';
import EmailTemplatesPage from '../pages/EmailTemplatesPage';
import ReqLibraryPage from '../pages/ReqLibraryPage';
import TripReqPage from '../pages/TripReqPage';
import CompliancePage from '../pages/CompliancePage';

const PAGES = {
  team: TeamPage,
  payments: PaymentsPage,
  notifications: NotificationsPage,
  security: SecurityPage,
  guestcredits: GuestCreditsPage,
  guests: GuestsPage,
  profile: ProfilePage,
  tripdefaults: TripDefaultsPage,
  bookingrules: BookingRulesPage,
  cancellation: CancellationPage,
  bookings: BookingsPage,
  transactions: TransactionsPage,
  trips: TripsPage,
  rooms: RoomsPage,
  emailtemplates: EmailTemplatesPage,
  reqlibrary: ReqLibraryPage,
  tripreq: TripReqPage,
  compliance: CompliancePage,
};

export default function MainApp() {
  const { page, adminAccessingTenant, setAdminAccessingTenant, session } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const PageComp = PAGES[page] || TeamPage;

  return (
    <div>
      {adminAccessingTenant && (
        <div style={{ display: 'flex', background: 'var(--ink)', color: '#fff', padding: '9px 20px', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 12.5, position: 'sticky', top: 0, zIndex: 50 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
          <span>Kapuli Admin — accessing this workspace with temporary Owner-level access</span>
          <button className="btn btn-sm" style={{ background: '#fff', color: 'var(--ink)', height: 26, padding: '0 12px' }} onClick={() => setAdminAccessingTenant(false)}>Exit to Kapuli Admin</button>
        </div>
      )}
      <div className="app">
        <Sidebar mobileOpen={mobileOpen} />
        <main className="main">
          <Topbar onMenu={() => setMobileOpen((v) => !v)} />
          <div className="content">
            <PageComp />
          </div>
        </main>
      </div>
    </div>
  );
}
