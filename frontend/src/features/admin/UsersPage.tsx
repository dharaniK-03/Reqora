import { useState } from 'react';
import { Icon } from '../../components/ui/Icon';
import { Field } from '../../components/ui/Shared';
import AdminLayout, { AdminHeading } from './AdminLayout';

const roles = ['Business Analyst', 'Stakeholder / Customer', 'Administrator'];
const statuses = ['Active', 'Invited', 'Deactivated'] as const;
type User = { id: number; name: string; email: string; role: string; status: typeof statuses[number]; last: string };
const initial: User[] = [
  { id: 1, name: 'Elena Vance', email: 'elena.vance@fincore.io', role: roles[0], status: 'Active', last: '2026-12-14 14:18' },
  { id: 2, name: 'Marcus Chen', email: 'marcus.chen@fincore.io', role: roles[1], status: 'Active', last: '2026-12-14 13:35' },
  { id: 3, name: 'Priya Nair', email: 'priya.nair@fincore.io', role: roles[1], status: 'Invited', last: '—' },
  { id: 4, name: 'Tomasz Kowalski', email: 't.kowalski@fincore.io', role: roles[0], status: 'Deactivated', last: '2026-10-02 09:14' },
];

export default function UsersPage() {
  const [users, setUsers] = useState(initial);
  const [creating, setCreating] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState(roles[0]);
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All roles');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [editing, setEditing] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState(roles[0]);
  const [message, setMessage] = useState('');
  const visible = users.filter(u => (u.name + ' ' + u.email).toLowerCase().includes(query.toLowerCase())
    && (roleFilter === 'All roles' || u.role === roleFilter) && (statusFilter === 'All statuses' || u.status === statusFilter));
  const update = (id: number, changes: Partial<User>) => setUsers(list => list.map(u => u.id === id ? { ...u, ...changes } : u));
  const invite = () => {
    if (users.some(u => u.email.toLowerCase() === email.trim().toLowerCase())) { setMessage('This email already appears in the sample list.'); return; }
    setUsers(list => [...list, { id: Math.max(...list.map(u => u.id)) + 1, name: name.trim(), email: email.trim(), role, status: 'Invited', last: '—' }]);
    setName(''); setEmail(''); setCreating(false); setMessage('Invitation added to the preview list.');
  };
  return <AdminLayout>
    <AdminHeading title="User management" description="Create, edit, and deactivate ASP.NET Core Identity accounts and assign system roles."
      action={<button className="primary" onClick={() => { setCreating(true); setMessage(''); }}><Icon name="userAdd"/> Create user</button>} />
    {creating && <section className="panel create-panel">
      <div className="panel-heading heading-with-action"><h2>Create new user</h2><button className="icon-button" aria-label="Close create user" onClick={() => setCreating(false)}><Icon name="close"/></button></div>
      <form className="create-grid" onSubmit={e => { e.preventDefault(); invite(); }}>
        <Field label="Full name"><input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Nadia Al-Mansoor"/></Field>
        <Field label="Work email"><input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nadia@fincore.io"/></Field>
        <Field label="Assign role"><select value={role} onChange={e => setRole(e.target.value)}>{roles.map(r => <option key={r}>{r}</option>)}</select></Field>
        <button className="primary" type="submit">Send invitation</button>
      </form>
    </section>}
    {message && <p className="admin-message" role="status">{message}</p>}
    <div className="table-toolbar">
      <div className="input-icon-wrap search-field"><Icon name="search" className="input-leading"/><input className="with-leading" aria-label="Search users" placeholder="Search by name or email..." value={query} onChange={e => setQuery(e.target.value)}/></div>
      <div className="toolbar-filters">
        <select aria-label="Filter by role" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>{['All roles', ...roles].map(r => <option key={r}>{r}</option>)}</select>
        <select aria-label="Filter by status" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>{['All statuses', ...statuses].map(s => <option key={s}>{s}</option>)}</select>
      </div>
    </div>
    <div className="table-wrap"><table className="admin-table"><thead><tr><th>User</th><th>Role</th><th>Status</th><th>Last sign-in</th><th className="align-right">Actions</th></tr></thead>
      <tbody>{visible.map(u => <tr key={u.id} className={u.status === 'Deactivated' ? 'muted-row' : ''}>
        <td><strong className="table-name">{u.name}</strong><span className="table-sub mono">{u.email}</span></td>
        <td><span className="chip neutral">{u.role}</span></td>
        <td><span className={'chip status-' + u.status.toLowerCase()}>{u.status}</span></td>
        <td className="mono table-mono">{u.last}</td>
        <td><div className="row-actions">
          {u.status !== 'Deactivated' && <button onClick={() => { setEditing(u.id); setEditName(u.name); setEditRole(u.role); }}>Edit</button>}
          {u.status === 'Active' && <button onClick={() => { update(u.id, { status: 'Deactivated' }); setMessage('Sample account deactivated.'); }}>Deactivate</button>}
          {u.status === 'Invited' && <><button onClick={() => setMessage('Invitation resend preview complete.')}>Resend invite</button><button onClick={() => { update(u.id, { status: 'Deactivated' }); setMessage('Sample invitation revoked.'); }}>Revoke</button></>}
          {u.status === 'Deactivated' && <button className="teal-text" onClick={() => { update(u.id, { status: 'Active' }); setMessage('Sample account reactivated.'); }}>Reactivate</button>}
        </div></td>
      </tr>)}
      {visible.length === 0 && <tr><td colSpan={5}>No matching users.</td></tr>}</tbody>
    </table></div>
    {editing !== null && <div className="modal-backdrop" onClick={() => setEditing(null)}>
      <section className="panel detail-modal" role="dialog" aria-modal="true" aria-label="Edit sample user" onClick={e => e.stopPropagation()}>
        <h2>Edit user</h2><form className="form-stack" onSubmit={e => { e.preventDefault(); update(editing, { name: editName, role: editRole }); setEditing(null); setMessage('Sample user updated.'); }}>
          <Field label="Full name"><input required value={editName} onChange={e => setEditName(e.target.value)}/></Field>
          <Field label="Role"><select value={editRole} onChange={e => setEditRole(e.target.value)}>{roles.map(r => <option key={r}>{r}</option>)}</select></Field>
          <div className="form-actions"><button type="button" className="secondary" onClick={() => setEditing(null)}>Cancel</button><button className="primary">Save changes</button></div>
        </form>
      </section>
    </div>}
  </AdminLayout>;
}
