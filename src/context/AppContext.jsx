import { createContext, useContext, useMemo, useState, useCallback, useRef } from 'react';
import { makeInitialTenant, makeInitialBrands } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // ----- auth / session -----
  const [session, setSession] = useState(null); // { role: 'admin' | 'tenant', name, email }
  const [adminAccessingTenant, setAdminAccessingTenant] = useState(false);

  // ----- tenant-wide data (shared across brands) -----
  const [tenant, setTenant] = useState(makeInitialTenant);
  const [brands, setBrands] = useState(makeInitialBrands);
  const [activeBrand, setActiveBrand] = useState('detours');

  // ----- navigation -----
  const [page, setPage] = useState('team');

  // ----- toast -----
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const toastTimer = useRef(null);
  const toast = useCallback((msg) => {
    setToastMsg(msg);
    setToastShow(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 2000);
  }, []);

  const goPage = useCallback((id) => {
    setPage(id);
    window.scrollTo(0, 0);
  }, []);

  const switchBrand = useCallback((key) => {
    setActiveBrand(key);
    toast('Now viewing ' + brands[key].label);
  }, [brands, toast]);

  const signOut = useCallback(() => {
    setSession(null);
    setAdminAccessingTenant(false);
    setPage('team');
  }, []);

  const brand = brands[activeBrand];

  const value = useMemo(() => ({
    session, setSession,
    adminAccessingTenant, setAdminAccessingTenant,
    tenant, setTenant,
    brands, setBrands,
    activeBrand, setActiveBrand, switchBrand,
    brand,
    page, goPage,
    toast, toastMsg, toastShow,
    signOut,
  }), [session, adminAccessingTenant, tenant, brands, activeBrand, brand, page, goPage, toast, toastMsg, toastShow, signOut, switchBrand]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
