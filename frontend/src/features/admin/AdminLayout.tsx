import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Brand } from '../../components/ui/Shared';
import { Icon } from '../../components/ui/Icon';

const links = [
  ['/admin', 'Admin Dashboard'],
  ['/admin/users', 'User Management'],
  ['/admin/configuration', 'System Configuration'],
  ['/admin/logs', 'Audit & AI Log'],
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <>
    <header className="workspace-header admin-header"><div className="page-shell workspace-bar">
      <div className="workspace-left"><Brand compact to="/admin" /><nav aria-label="Administrator navigation">
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/admin'}>{label}</NavLink>)}
      </nav></div>
      <div className="workspace-user">
        <Link to="/notifications" className="bell-button" aria-label="Notifications"><Icon name="bell"/><i /></Link>
        <span className="user-details"><span className="avatar admin-avatar">SL</span><span>Soren Lindqvist<small>Administrator</small></span></span>
      </div>
    </div></header>
    <main className="page-shell admin-main">{children}</main>
  </>;
}

export function AdminHeading({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="admin-heading"><div><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}
