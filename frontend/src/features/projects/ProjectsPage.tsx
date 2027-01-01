import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Workspace } from '../../components/ui/Shared';
import { Icon, type IconName } from '../../components/ui/Icon';
import { moduleShort, useProjects } from './ProjectStore';

const tasks = [
  { tag: 'Conflict · FinCore', code: 'CNF-12', title: 'Resolve 3DS2 latency vs. fraud rule', detail: 'Compliance requires synchronous check; Checkout requires <300ms.', tone: 'error-text', project: 'PRJ-104', module: 5 },
  { tag: 'AI Review · Claims Triage', code: '18 items', title: 'Review extracted requirements', detail: '2 semantic duplicates and 4 ambiguity flags detected.', tone: 'teal-text', project: 'PRJ-108', module: 3 },
  { tag: 'Approval Gate · FinCore', code: 'SRS v1.2', title: 'Revise rejected SRS Section 4.3', detail: 'Update audit retention period and re-submit for sign-off.', tone: 'warning-text', project: 'PRJ-104', module: 7 },
];
const tones: Record<string, string> = { 'Gate Blocked': 'status-invited', 'In Progress': 'ai', 'Gate Approved': 'status-active', Draft: 'neutral' };
export default function ProjectsPage() {
  const { projects } = useProjects();
  const [status, setStatus] = useState('All statuses');
  const visible = projects.filter(p => status === 'All statuses' || p.status === status);
  const stats: { label: string; value: string; detail: string; icon: IconName; tone?: string }[] = [
    { label: 'Assigned projects', value: String(projects.length), detail: '4 active · 1 in UAT validation', icon: 'work' },
    { label: 'Items to review', value: '18', detail: 'AI-extracted requirements awaiting BA sign-off', icon: 'checklist', tone: 'teal-text' },
    { label: 'Unresolved conflicts', value: '3', detail: 'Competing rules across 2 projects', icon: 'warning', tone: 'warning-text' },
  ];
  return <Workspace>
    <div className="admin-heading"><div><h1>BA project workspace</h1><p>Track your active software projects, pending AI extraction reviews, and unresolved stakeholder conflicts.</p></div>
      <Link className="primary" to="/projects/new"><Icon name="plus"/> Create project</Link>
    </div>
    <div className="project-stats">{stats.map(s => <section className="panel stat-card" key={s.label}>
      <div className="stat-label">{s.label}<Icon name={s.icon} className={s.tone}/></div><div className="stat-value">{s.value}</div><p>{s.detail}</p>
    </section>)}</div>
    <div className="project-dashboard-grid">
      <section className="project-list-section">
        <div className="section-title"><h2>All projects</h2><select aria-label="Filter projects by status" value={status} onChange={e => setStatus(e.target.value)}>
          {['All statuses','In Progress','Gate Blocked','Gate Approved','Draft'].map(s => <option key={s}>{s}</option>)}
        </select></div>
        <div className="table-wrap"><table className="admin-table project-table"><thead><tr><th>Project</th><th>Current module</th><th>Status</th><th className="align-right">Updated</th></tr></thead>
          <tbody>{visible.map(p => <tr key={p.key}><td><Link to={'/projects/' + p.key}>{p.key === 'PRJ-104' ? p.name.replace(' Modernization', '') : p.name}</Link><span className="table-sub mono">{p.key} · {p.stakeholderCount} stakeholders</span></td>
            <td>Module {p.module} · {moduleShort[p.module - 1]}</td><td><span className={'chip ' + tones[p.status]}>{p.status}</span></td><td className="mono table-mono align-right">{p.updated}</td></tr>)}
            {!visible.length && <tr><td colSpan={4}>No projects match this status.</td></tr>}
          </tbody></table></div>
      </section>
      <section><div className="section-title"><h2>Pending tasks</h2></div>
        <div className="task-list">{tasks.map(t => <Link className="task" key={t.title} to={`/projects/${t.project}/modules/${t.module}`}>
          <div className="task-label"><span className={t.tone}>{t.tag}</span><span className="mono">{t.code}</span></div>
          <strong>{t.title}</strong><p>{t.detail}</p>
        </Link>)}</div>
      </section>
    </div>
  </Workspace>;
}
