import { Link, NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Icon } from './Icon';

export function Brand({ compact = false, to = '/login' }: { compact?: boolean; to?: string }) {
  return <Link to={to} className={`brand ${compact ? 'brand-compact' : ''}`}><span className="brand-icon"><Icon name="document" /></span><span>Reqora</span></Link>;
}

export function AuthFrame({ children, badge, back, footer, note }: {
  children: ReactNode; badge?: ReactNode; back?: boolean; footer: ReactNode; note: string;
}) {
  return <div className="auth-frame">
    <header className="page-shell auth-header"><Brand />{back ? <Link className="back-link" to="/login"><Icon name="back" /> Back to sign in</Link> : badge}</header>
    <main className="auth-main">{children}</main>
    <footer className="page-shell auth-footer"><span>{footer}</span><span className="mono">{note}</span></footer>
  </div>;
}

export function WorkspaceHeader() {
  return <header className="workspace-header"><div className="page-shell workspace-bar">
    <div className="workspace-left"><Brand compact to="/projects" /><nav aria-label="Main navigation">
      <NavLink to="/projects">Projects</NavLink>
      <NavLink to="/notifications">Notifications</NavLink>
      <NavLink to="/profile">Profile &amp; Settings</NavLink>
    </nav></div>
    <div className="workspace-user"><Link to="/notifications" className="bell-button" aria-label="Notifications"><Icon name="bell"/><i /></Link>
      <Link to="/profile" className="user-details"><span className="avatar">EV</span><span>Elena Vance<small>Business Analyst</small></span></Link>
    </div>
  </div></header>;
}

export function Workspace({ children }: { children: ReactNode }) {
  return <><WorkspaceHeader /><main className="page-shell workspace-main">{children}</main></>;
}

export function Field({ label, children }: { label: ReactNode; children: ReactNode }) {
  return <label className="field"><span className="field-label">{label}</span>{children}</label>;
}

export function Notice({ children }: { children: ReactNode }) {
  return <div className="notice" role="status"><Icon name="circle" /> <span>{children}</span></div>;
}
