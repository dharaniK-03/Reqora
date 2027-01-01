import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthFrame, Field, Notice } from '../../components/ui/Shared';
import { Icon } from '../../components/ui/Icon';

function PasswordField({ label, placeholder, value, onChange, reveal = false }: {
  label: string; placeholder?: string; value: string; onChange: (value: string) => void; reveal?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  return <Field label={label}><span className={reveal ? 'input-icon-wrap' : ''}>
    {reveal && <Icon name="lock" className="input-leading" />}
    <input type={visible ? 'text' : 'password'} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} required className={reveal ? 'with-icons' : ''} />
    {reveal && <button type="button" className="input-trailing" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)}><Icon name="eye" /></button>}
  </span></Field>;
}

export function LoginPage() {
  const [email, setEmail] = useState('elena.vance@fincore.io');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  return <AuthFrame badge={<span className="pill mono">ASP.NET Core Identity · Role-Based Access</span>} footer="Reqora·AI-Powered Requirements Engineering" note="v1.0 · Local Ollama Runtime">
    <section className="auth-card narrow">
      <div className="intro"><h1>Sign in to Reqora</h1><p>Enter your work credentials. You will be routed to your Administrator, Business Analyst, or Stakeholder workspace.</p></div>
      <form className="form-stack" onSubmit={e => { e.preventDefault(); navigate('/notifications'); }}>
        <Field label="Work email"><span className="input-icon-wrap"><Icon name="mail" className="input-leading"/><input className="with-leading" type="email" value={email} onChange={e => setEmail(e.target.value)} required /></span></Field>
        <div className="password-row"><Link to="/reset-password" className="forgot-link">Forgot password?</Link>
          <PasswordField label="Password" value={password} onChange={setPassword} reveal placeholder="••••••••••••" />
        </div>
        <label className="check-line"><input type="checkbox" defaultChecked />Keep me signed in for 14 days</label>
        <button className="primary full" type="submit">Sign in <Icon name="arrow" /></button>
      </form>
    </section>
  </AuthFrame>;
}

export function SetPasswordPage() {
  const [name, setName] = useState('Marcus Chen');
  const [title, setTitle] = useState('Risk & Compliance');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');
  const checks = [
    ['12+ characters', password.length === 0 || password.length >= 12],
    ['Uppercase & number', password.length === 0 || /[A-Z]/.test(password) && /[0-9]/.test(password)],
    ['Special symbol', /[^a-zA-Z0-9]/.test(password)],
  ] as const;
  return <AuthFrame badge={<span className="pill teal mono">Stakeholder Invitation</span>} footer={<>Already have an account? <Link to="/login">Sign in</Link></>} note="Invitation expires in 48h">
    <section className="auth-card wide">
      <div className="invite-box"><div><span className="eyebrow">Invited by Elena Vance (BA)</span><strong>FinCore Payment Gateway Modernization</strong></div><span className="chip teal">Compliance Lead</span></div>
      <div className="intro"><h1>Complete your account</h1><p>Set a password to activate your stakeholder account, submit requirements, and review BRD/SRS baselines.</p></div>
      <form className="form-stack" onSubmit={e => { e.preventDefault(); setMessage(password !== confirm ? 'Passwords do not match.' : checks.every(c => c[1]) ? 'Account activation preview complete.' : 'Complete the password requirements.'); }}>
        <div className="two-col"><Field label="Full name"><input value={name} onChange={e => setName(e.target.value)} required /></Field><Field label="Department / Title"><input value={title} onChange={e => setTitle(e.target.value)} required /></Field></div>
        <Field label="Invited email"><input className="readonly mono" value="marcus.chen@fincore.io" readOnly /></Field>
        <div><PasswordField label="New password" value={password} onChange={setPassword} placeholder="Minimum 12 characters" />
          <div className="password-checks">{checks.map(([label, ok]) => <span key={label} className={ok ? 'met' : ''}><Icon name={ok ? 'circle' : 'emptyCircle'} />{label}</span>)}</div>
        </div>
        <PasswordField label="Confirm password" value={confirm} onChange={setConfirm} placeholder="Re-enter password" />
        <button type="submit" className="primary full">Activate account &amp; continue</button>
        {message && <Notice>{message}</Notice>}
      </form>
    </section>
  </AuthFrame>;
}

export function ResetPasswordPage() {
  const [tab, setTab] = useState<'request' | 'reset'>('request');
  const [email, setEmail] = useState('elena.vance@fincore.io');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');
  const switchTab = (next: 'request' | 'reset') => { setTab(next); setMessage(''); };
  return <AuthFrame back footer="Need help? Contact your Reqora Administrator." note="Token TTL: 30m">
    <section className="auth-card narrow reset-card">
      <div className="tabs" role="tablist" aria-label="Password reset steps">
        <button role="tab" aria-selected={tab === 'request'} onClick={() => switchTab('request')}>1. Request link</button>
        <button role="tab" aria-selected={tab === 'reset'} onClick={() => switchTab('reset')}>2. Set new password</button>
      </div>
      {tab === 'request' ? <>
        <div className="intro"><h1>Reset your password</h1><p>Enter the email associated with your Reqora account. We will send a single-use ASP.NET Core Identity reset link.</p></div>
        <form className="form-stack" onSubmit={e => { e.preventDefault(); setMessage('Reset link request preview complete.'); }}>
          <Field label="Work email"><span className="input-icon-wrap"><Icon name="mail" className="input-leading"/><input type="email" className="with-leading" value={email} onChange={e => setEmail(e.target.value)} required /></span></Field>
          <button className="primary full" type="submit">Send reset link</button>
        </form>
      </> : <>
        <div className="intro"><h1>Choose a new password</h1><p>Enter and confirm your new password for {email}.</p></div>
        <form className="form-stack" onSubmit={e => { e.preventDefault(); setMessage(password === confirm ? 'Password update preview complete.' : 'Passwords do not match.'); }}>
          <PasswordField label="New password" value={password} onChange={setPassword} placeholder="Minimum 12 characters" />
          <PasswordField label="Confirm new password" value={confirm} onChange={setConfirm} placeholder="Re-enter new password" />
          <button className="primary full" type="submit">Update password</button>
        </form>
      </>}
      {message && <Notice>{message}</Notice>}
    </section>
  </AuthFrame>;
}
