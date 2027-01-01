import { Link, NavLink, useParams } from 'react-router-dom';
import type { ReactNode } from 'react';
import { WorkspaceHeader } from '../../components/ui/Shared';
import { Icon } from '../../components/ui/Icon';
import { moduleNames, moduleShort, type Project, useProjects } from './ProjectStore';

export function ProjectFrame({ project, children }: { project: Project; children: ReactNode }) {
  const base = '/projects/' + project.key;
  return <><WorkspaceHeader />
    <div className="project-nav-bar"><nav className="page-shell project-nav" aria-label="Project modules">
      <NavLink to={base} end>Workspace Home</NavLink>
      <NavLink to={base + '/stakeholders'}>M1 · Stakeholders</NavLink>
      {moduleShort.slice(1).map((label, i) => {
        const n = i + 2;
        const locked = n >= 8 && project.status !== 'Gate Approved';
        return locked ? <span key={n} className="module-locked" aria-disabled="true"><Icon name="lock"/> M{n} · {label}</span>
          : <NavLink key={n} to={base + '/modules/' + n}>M{n} · {label}</NavLink>;
      })}
    </nav></div>
    <main className="page-shell workspace-main">{children}</main>
  </>;
}
export function MissingProject() {
  return <><WorkspaceHeader/><main className="page-shell workspace-main"><h1>Project not found</h1><Link to="/projects">Back to Projects</Link></main></>;
}
const progress = [
  ['Completed', '8 stakeholders registered · 24 linked reqs'],
  ['Completed', '32 raw submissions & meeting notes'],
  ['Completed', '46 structured requirements · 2 duplicates merged'],
  ['Completed', 'MoSCoW backlog approved (19 Must-Have)'],
  ['1 Open', '4 resolved · 1 open conflict (CNF-12)'],
  ['In Revision', 'Lexical editor · DOCX/PDF export ready'],
  ['Action Needed', 'BRD approved · SRS awaiting re-submission'],
  ['Locked', 'User stories, PlantUML use cases, RTM'],
  ['Locked', 'UAT scenario generation & QA reporting'],
];
export default function ProjectWorkspace() {
  const { key, moduleNumber } = useParams();
  const { projects } = useProjects();
  const project = projects.find(p => p.key === key);
  if (!project) return <MissingProject/>;
  const n = Number(moduleNumber);
  const base = '/projects/' + project.key;
  if (moduleNumber) {
    const valid = n >= 2 && n <= 9 && Number.isInteger(n);
    const locked = n >= 8 && project.status !== 'Gate Approved';
    return <ProjectFrame project={project}><div className="page-heading"><div><p className="mono">{project.key} · {project.name}</p>
      <h1>{valid ? moduleNames[n - 1] : 'Module not found'}</h1><p>{locked ? 'Both BRD and SRS approval is required to unlock this module.' : 'Module workspace preview'}</p></div></div>
      <section className="panel"><Link to={base}>Back to workspace home</Link></section>
    </ProjectFrame>;
  }
  const isSample = project.key === 'PRJ-104';
  return <ProjectFrame project={project}>
    <div className="page-heading project-home-heading"><div>
      <div className="project-badges"><span className="term-chip mono">{project.key}</span><span className="chip status-invited">Module {project.module} · {project.status === 'Gate Blocked' ? 'Gate Pending' : project.status}</span></div>
      <h1>{project.name}</h1><p>{project.description}</p></div>
      <Link className="secondary" to={base + '/edit'}><Icon name="edit"/> Edit project</Link>
    </div>
    {isSample && <section className="panel approval-panel">
      <div className="panel-heading heading-with-action"><div><h2>Module 7 → Module 8 approval gate</h2><p>Both BRD and SRS must receive customer approval before Module 8 (Development Artifact Generation) unlocks.</p></div>
        <span className="chip role-chip"><Icon name="lock"/> Module 8 Locked</span></div>
      <div className="model-grid">
        <div className="inset-card heading-with-action"><div><strong>Business Requirements Document (BRD v1.4)</strong><p>Approved by David Park on 2026-12-13</p></div><span className="chip status-active">Approved</span></div>
        <div className="inset-card heading-with-action rejected-card"><div><strong>Software Requirements Spec (SRS v1.2)</strong><p className="error-text">Rejected by Marcus Chen · Section 4.3 revision needed</p></div><span className="chip status-failed">Rejected</span></div>
      </div>
    </section>}
    <section className="workflow-section"><h2>Workflow progress (Modules 1 to 9)</h2>
      <div className="workflow-grid">{moduleNames.map((name, i) => {
        const status = isSample ? progress[i][0] : i + 1 < project.module ? 'Completed' : i + 1 === project.module ? 'In Progress' : 'Pending';
        const locked = i >= 7 && project.status !== 'Gate Approved';
        const content = <><div className="workflow-top"><span className="mono">Module {i + 1}{isSample && i === 6 ? ' · Active' : ''}</span>
          <span className={'chip ' + (status === 'Completed' ? 'status-active' : status === 'In Revision' ? 'ai' : status === 'Action Needed' ? 'status-failed' : status === '1 Open' ? 'status-invited' : 'neutral')}>{locked ? <><Icon name="lock"/> Locked</> : status}</span></div>
          <strong>{name}</strong><p>{isSample ? progress[i][1] : moduleShort[i]}</p></>;
        const cls = 'panel workflow-card ' + (locked ? 'workflow-locked' : isSample && i === 6 ? 'workflow-active' : '');
        return locked ? <div key={name} className={cls}>{content}</div> :
          <Link key={name} className={cls} to={i === 0 ? base + '/stakeholders' : base + '/modules/' + (i + 1)}>{content}</Link>;
      })}</div>
    </section>
  </ProjectFrame>;
}
