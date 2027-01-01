import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Field } from '../../components/ui/Shared';
import { Icon } from '../../components/ui/Icon';
import { type Project, useProjects } from './ProjectStore';
import { MissingProject } from './ProjectWorkspace';

export default function ProjectForm() {
  const { key } = useParams();
  const { projects, saveProject } = useProjects();
  const existing = projects.find(p => p.key === key);
  const navigate = useNavigate();
  const [name, setName] = useState(existing?.name ?? '');
  const [projectKey, setKey] = useState(existing?.key ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [objectives, setObjectives] = useState(existing?.objectives.length ? existing.objectives : ['']);
  const [inScope, setInScope] = useState(existing?.inScope ?? '');
  const [outScope, setOutScope] = useState(existing?.outScope ?? '');
  const [error, setError] = useState('');
  if (key && !existing) return <MissingProject/>;
  const submit = () => {
    const normalized = projectKey.trim().toUpperCase();
    if (!normalized || !name.trim()) { setError('Enter a project name and key.'); return; }
    if (!/^[A-Z0-9-]+$/.test(normalized)) { setError('Use letters, numbers, and hyphens for the project key.'); return; }
    if (!existing && projects.some(p => p.key === normalized)) { setError('This project key is already in use.'); return; }
    const project: Project = { ...(existing ?? { module: 1, status: 'Draft', stakeholderCount: 0, stakeholders: [] }), key: normalized, name: name.trim(), description, objectives: objectives.filter(v => v.trim()), inScope, outScope, updated: 'Just now' };
    saveProject(project);
    navigate(existing ? '/projects/' + normalized : '/projects/' + normalized + '/stakeholders');
  };
  return <div className="project-form-frame">
    <header className="workspace-header"><div className="page-shell project-form-bar">
      <Link to={existing ? '/projects/' + existing.key : '/projects'} className="back-link"><Icon name="back"/> Back to Projects</Link>
      <span className="mono">Module 1 · Project Setup</span>
    </div></header>
    <main className="page-shell project-form-main"><div className="project-form-content">
      <div className="project-form-intro"><h1>Create / edit project</h1><p>Define project identity, business objectives, and scope boundaries. These fields seed Module 6 BRD and SRS generation.</p></div>
      <form className="panel project-form" onSubmit={e => { e.preventDefault(); submit(); }}>
        <div className="project-name-grid"><Field label="Project name"><input required value={name} onChange={e => setName(e.target.value)} placeholder="Project name"/></Field>
          <Field label="Project key"><input className="mono" required readOnly={!!existing} value={projectKey} onChange={e => setKey(e.target.value)} placeholder="PRJ-123"/></Field></div>
        <Field label="Description"><textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe the project"/></Field>
        <div><div className="section-title"><span className="field-label">Business objectives</span><button type="button" className="text-button inline-action" onClick={() => setObjectives(v => [...v, ''])}><Icon name="plus"/> Add objective</button></div>
          <div className="objective-list">{objectives.map((v, i) => <div className="objective" key={i}><span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <input aria-label={'Business objective ' + (i + 1)} value={v} onChange={e => setObjectives(list => list.map((x, n) => n === i ? e.target.value : x))}/></div>)}</div>
        </div>
        <div className="two-col"><Field label="In scope"><textarea value={inScope} onChange={e => setInScope(e.target.value)}/></Field>
          <Field label="Out of scope"><textarea value={outScope} onChange={e => setOutScope(e.target.value)}/></Field></div>
        {error && <p className="error-text" role="alert">{error}</p>}
        <div className="form-actions"><Link className="secondary" to={existing ? '/projects/' + existing.key : '/projects'}>Cancel</Link><button className="primary">Save project</button></div>
      </form>
    </div></main>
  </div>;
}
