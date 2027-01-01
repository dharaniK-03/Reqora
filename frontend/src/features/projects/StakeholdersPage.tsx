import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Field } from '../../components/ui/Shared';
import { Icon } from '../../components/ui/Icon';
import { requirements, type Stakeholder, useProjects } from './ProjectStore';
import { MissingProject, ProjectFrame } from './ProjectWorkspace';

const roles = ['Product Sponsor', 'Compliance Lead', 'Operations Representative', 'Security Architect'];
export default function StakeholdersPage() {
  const { key } = useParams();
  const { projects, saveStakeholder } = useProjects();
  const project = projects.find(p => p.key === key);
  const [creating, setCreating] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState(roles[0]);
  const [selected, setSelected] = useState<number | null>(project?.stakeholders[0]?.id ?? null);
  const [editing, setEditing] = useState<Stakeholder | null>(null);
  const [link, setLink] = useState('');
  const [message, setMessage] = useState('');
  const [showAll, setShowAll] = useState(false);
  if (!project) return <MissingProject/>;
  const person = project.stakeholders.find(s => s.id === selected);
  const save = (s: Stakeholder) => saveStakeholder(project.key, s);
  const invite = () => {
    if (project.stakeholders.some(s => s.email.toLowerCase() === email.trim().toLowerCase())) { setMessage('This email is already registered.'); return; }
    const id = Math.max(0, ...project.stakeholders.map(s => s.id)) + 1;
    save({ id, name: name.trim(), email: email.trim(), role, status: 'Invited', links: [] });
    setSelected(id); setName(''); setEmail(''); setCreating(false); setMessage('Invitation added to the preview register.');
  };
  const available = Object.keys(requirements).sort().filter(id => !person?.links.includes(id));
  return <ProjectFrame project={project}>
    <div className="admin-heading"><div><p className="project-context mono">{project.key} · {project.name}</p><h1>Stakeholder register</h1>
      <p>Add, invite, and edit project stakeholders, assign business roles, and link stakeholders to requirements.</p></div>
      <button className="primary" onClick={() => { setCreating(true); setEditing(null); setName(''); setEmail(''); setRole(roles[0]); setMessage(''); }}><Icon name="userAdd"/> Invite stakeholder</button>
    </div>
    {(creating || editing) && <section className="panel create-panel stakeholder-form-panel">
      <div className="panel-heading heading-with-action"><h2>{editing ? 'Edit stakeholder' : 'Add & invite stakeholder'}</h2>
        <button className="icon-button" aria-label="Close stakeholder form" onClick={() => { setCreating(false); setEditing(null); }}><Icon name="close"/></button></div>
      <form className="create-grid" onSubmit={e => { e.preventDefault(); if (editing) { save({ ...editing, name: name.trim(), email: email.trim(), role }); setEditing(null); setMessage('Stakeholder updated.'); } else invite(); }}>
        <Field label="Full name"><input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Hannah Brooks"/></Field>
        <Field label="Email address"><input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="hannah.brooks@fincore.io"/></Field>
        <Field label="Stakeholder role"><select value={role} onChange={e => setRole(e.target.value)}>{roles.map(r => <option key={r}>{r}</option>)}</select></Field>
        <button className="primary">{editing ? 'Save changes' : 'Send invitation'}</button>
      </form>
    </section>}
    {message && <p role="status" className="admin-message">{message}</p>}
    <div className="stakeholder-grid"><div className="table-wrap"><table className="admin-table stakeholder-table">
      <thead><tr>{['Stakeholder','Project role','Account','Linked reqs','Actions'].map(h => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{project.stakeholders.map(s => <tr key={s.id} className={s.id === selected ? 'selected-row' : ''}>
        <td><button className="table-select" onClick={() => { setSelected(s.id); setLink(''); setShowAll(false); }}>{s.name}</button><span className="table-sub mono">{s.email}</span></td>
        <td>{s.role}</td><td><span className={'chip ' + (s.status === 'Active' ? 'status-active' : 'status-invited')}>{s.status}</span></td>
        <td><button className={'text-button mono ' + (s.id === selected ? '' : 'muted-button')} onClick={() => { setSelected(s.id); setLink(''); setShowAll(false); }}>{s.links.length} linked</button></td>
        <td><button className="text-button" onClick={() => { setEditing(s); setCreating(false); setName(s.name); setEmail(s.email); setRole(s.role); setSelected(s.id); }}>Edit</button></td>
      </tr>)}{!project.stakeholders.length && <tr><td colSpan={5}>No stakeholders registered yet.</td></tr>}</tbody>
    </table></div>
    {person && <aside className="panel selected-stakeholder">
      <div className="panel-heading"><span className="eyebrow">Selected stakeholder</span><h2>{person.name}</h2><p>{person.role} · Linked requirements</p></div>
      <div className="linked-list">{(showAll ? person.links : person.links.slice(0, 2)).map(id => <div className="linked-item" key={id}><div><span className="mono">{id}</span><p>{requirements[id] ?? id}</p></div>
        <button className="icon-button" aria-label={'Unlink ' + id} onClick={() => save({ ...person, links: person.links.filter(x => x !== id) })}><Icon name="close"/></button></div>)}</div>
      {person.links.length > 2 && <button className="text-button linked-toggle" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show fewer' : 'Show all ' + person.links.length + ' links'}</button>}
      <form className="link-requirement" onSubmit={e => { e.preventDefault(); if (link) { save({ ...person, links: [...person.links, link] }); setLink(''); } }}>
        <select aria-label="Link a requirement" value={link} onChange={e => setLink(e.target.value)}><option value="">Link a requirement...</option>{available.map(id => <option key={id} value={id}>{id} · {requirements[id]}</option>)}</select>
        <button className="primary" disabled={!link}>Link</button>
      </form>
    </aside>}</div>
  </ProjectFrame>;
}
