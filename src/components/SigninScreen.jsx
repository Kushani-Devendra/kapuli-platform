import { useState } from 'react';
import { useApp } from '../context/AppContext';

const ADMIN_EMAIL = 'admin@kapuli.com';
const TENANT_EMAIL = 'daniel@detourstravel.com';

export default function SigninScreen() {
  const { setSession } = useApp();
  const [step, setStep] = useState('email'); // email | password | google | reset
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [password, setPassword] = useState('');
  const [pw1, setPw1] = useState('');
  const [pw2, setPw2] = useState('');

  const rules = {
    len: pw1.length >= 8,
    upper: /[A-Z]/.test(pw1),
    num: /[0-9]/.test(pw1),
    special: /[^A-Za-z0-9]/.test(pw1),
    match: pw1.length > 0 && pw1 === pw2,
  };
  const allMet = Object.values(rules).every(Boolean);

  function submitEmail() {
    const val = email.trim().toLowerCase();
    if (!val || !val.includes('@')) { setError('Enter a valid email address'); return; }
    setError('');
    if (val === ADMIN_EMAIL) {
      setStep('password');
    } else {
      // Any other email: simulate Google SSO tenant login for demo purposes
      setStep('google');
      setTimeout(() => {
        setSession({ role: 'tenant', name: 'Daniel Alvarez', email: val || TENANT_EMAIL });
      }, 1400);
    }
  }

  function submitPassword() {
    if (!password) { setError('Enter your password'); return; }
    setError('');
    if (password === 'firstlogin') {
      setStep('reset');
      return;
    }
    setSession({ role: 'admin', name: 'Kapuli Admin', email });
  }

  function submitReset() {
    if (!allMet) return;
    setSession({ role: 'admin', name: 'Kapuli Admin', email });
  }

  return (
    <div id="signinScreen">
      <div className="signin-card">
        <div className="signin-mark"><div className="mark">K</div><div className="word">Kapuli</div></div>

        {step === 'email' && (
          <div>
            <div className="signin-title">Sign in</div>
            <div className="signin-sub">Enter your email to continue</div>
            {error && <div className="signin-error show">{error}</div>}
            <div className="field">
              <label>Email address</label>
              <input type="text" placeholder="you@company.com" value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') submitEmail(); }} />
            </div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 14 }} onClick={submitEmail}>Continue</button>
          </div>
        )}

        {step === 'password' && (
          <div>
            <div className="signin-title">Enter your password</div>
            <div className="signin-sub">Signing in with email &amp; password</div>
            <div className="signin-locked-email">
              <span>{email}</span>
              <button onClick={() => { setStep('email'); setError(''); }}>Change</button>
            </div>
            {error && <div className="signin-error show">{error}</div>}
            <div className="field">
              <label>Password</label>
              <input type="password" placeholder="Temporary password" value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') submitPassword(); }} />
            </div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 14 }} onClick={submitPassword}>Sign in</button>
          </div>
        )}

        {step === 'google' && (
          <div className="signin-google-state">
            <div className="spinner" />
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>Redirecting to Google Workspace…</div>
            <div style={{ fontSize: 12, color: 'var(--ink-faint)' }}>Authenticating <span>{email}</span></div>
          </div>
        )}

        {step === 'reset' && (
          <div>
            <div className="signin-title">Set a new password</div>
            <div className="signin-sub">This is your first login — choose a permanent password before continuing.</div>
            <div className="field"><label>New password</label><input type="password" value={pw1} onChange={(e) => setPw1(e.target.value)} /></div>
            <div className="field"><label>Confirm new password</label><input type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} /></div>
            <div className="pw-checklist">
              <div className={`pw-check-item${rules.len ? ' met' : ''}`}><span className="ic" />At least 8 characters</div>
              <div className={`pw-check-item${rules.upper ? ' met' : ''}`}><span className="ic" />One uppercase letter</div>
              <div className={`pw-check-item${rules.num ? ' met' : ''}`}><span className="ic" />One number</div>
              <div className={`pw-check-item${rules.special ? ' met' : ''}`}><span className="ic" />One special character</div>
              <div className={`pw-check-item${rules.match ? ' met' : ''}`}><span className="ic" />Passwords match</div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 16 }} disabled={!allMet} onClick={submitReset}>Set new password &amp; continue</button>
          </div>
        )}

        <div className="signin-footer">
          Don't have an account? <a href="https://kapuli.com/contact" target="_blank" rel="noopener">Contact us to get started</a>
        </div>
      </div>
    </div>
  );
}
