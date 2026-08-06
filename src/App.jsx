import { AppProvider, useApp } from './context/AppContext';
import SigninScreen from './components/SigninScreen';
import AdminApp from './components/AdminApp';
import MainApp from './components/MainApp';
import Toast from './components/ui/Toast';

function Shell() {
  const { session, adminAccessingTenant } = useApp();

  if (!session) return <><SigninScreen /><Toast /></>;
  if (session.role === 'admin' && !adminAccessingTenant) return <><AdminApp /><Toast /></>;
  return <><MainApp /><Toast /></>;
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
