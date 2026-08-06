import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { toastMsg, toastShow } = useApp();
  return (
    <div className={`toast${toastShow ? ' show' : ''}`}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="20 6 9 17 4 12" />
      </svg>
      <span>{toastMsg}</span>
    </div>
  );
}
