import { useState } from 'react';
import { Field, Notice, Workspace } from '../../components/ui/Shared';

const preferences = [
  ['New stakeholder submissions', 'Alert when raw needs are posted in Module 2'],
  ['Document review & approvals', 'BRD/SRS review requests, comments, and rejections'],
  ['Completed AI jobs', 'Notify when Ollama extraction, BRD, or UAT jobs finish'],
  ['Daily digest email', 'Summary of unresolved conflicts at 09:00'],
];

export default function ProfilePage() {
  const [name, setName] = useState('Elena Vance');
  const [title, setTitle] = useState('Lead Business Analyst');
  const [zone, setZone] = useState('UTC-08:00 (Pacific Time)');
  const [prefs, setPrefs] = useState([true, true, true, false]);
  const [profileMessage, setProfileMessage] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  return <Workspace>
    <div className="page-heading"><div><h1>Profile &amp; settings</h1><p>Manage your account details, ASP.NET Core Identity password, and notification preferences.</p></div><span className="chip role-chip">Role: Business Analyst</span></div>
    <div className="profile-grid"><div className="profile-column">
      <section className="panel">
        <div className="panel-heading"><h2>Personal details</h2><p>Displayed on requirement attributions, BRD/SRS author blocks, and stakeholder invites.</p></div>
        <form className="profile-form" onSubmit={e => { e.preventDefault(); setProfileMessage('Profile changes saved for this session.'); }}>
          <div className="two-col">
            <Field label="Full name"><input value={name} onChange={e => setName(e.target.value)} required /></Field>
            <Field label="Job title"><input value={title} onChange={e => setTitle(e.target.value)} required /></Field>
            <Field label="Work email"><input className="mono" type="email" defaultValue="elena.vance@fincore.io" required /></Field>
            <Field label="Time zone"><select value={zone} onChange={e => setZone(e.target.value)}>{['UTC-08:00 (Pacific Time)', 'UTC+00:00 (London)', 'UTC+01:00 (Central European)'].map(z => <option key={z}>{z}</option>)}</select></Field>
          </div>
          <div className="form-actions"><button className="primary">Save profile</button></div>
          {profileMessage && <Notice>{profileMessage}</Notice>}
        </form>
      </section>
      <section className="panel">
        <div className="panel-heading"><h2>Change password</h2><p>Update your ASP.NET Core Identity credentials.</p></div>
        <form className="profile-form" onSubmit={e => { e.preventDefault(); if (next !== confirm) { setPasswordMessage('Passwords do not match.'); return; } setPasswordMessage('Password update preview complete.'); setCurrent(''); setNext(''); setConfirm(''); }}>
          <Field label="Current password"><input type="password" placeholder="Enter current password" value={current} onChange={e => setCurrent(e.target.value)} required /></Field>
          <div className="two-col">
            <Field label="New password"><input type="password" placeholder="Minimum 12 characters" value={next} onChange={e => setNext(e.target.value)} required /></Field>
            <Field label="Confirm new password"><input type="password" placeholder="Re-enter new password" value={confirm} onChange={e => setConfirm(e.target.value)} required /></Field>
          </div>
          <div className="form-actions"><button className="secondary">Update password</button></div>
          {passwordMessage && <Notice>{passwordMessage}</Notice>}
        </form>
      </section>
    </div>
    <section className="panel preferences">
      <div className="panel-heading"><h2>Notification preferences</h2><p>Choose which Reqora events trigger in-app and email alerts.</p></div>
      {preferences.map(([label, description], i) => <label className="preference" key={label}>
        <span><strong>{label}</strong><small>{description}</small></span>
        <input type="checkbox" checked={prefs[i]} onChange={e => setPrefs(p => p.map((v, j) => i === j ? e.target.checked : v))} />
      </label>)}
    </section></div>
  </Workspace>;
}
