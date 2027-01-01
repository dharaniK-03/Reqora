import { Link } from 'react-router-dom';
import { Icon, type IconName } from '../../components/ui/Icon';
import AdminLayout, { AdminHeading } from './AdminLayout';

const stats: { label: string; value: string; detail: string; icon: IconName; tone?: string }[] = [
  { label: 'Total users', value: '48', detail: '9 BAs · 36 Stakeholders · 3 Admins', icon: 'users' },
  { label: 'Active projects', value: '14', detail: '3 at Module 7 approval gate', icon: 'folder' },
  { label: 'AI calls (24h)', value: '312', detail: '99.4% success · 2.1s avg latency', icon: 'brain', tone: 'teal-text' },
  { label: 'Pending invitations', value: '5', detail: 'Stakeholders awaiting setup', icon: 'mail', tone: 'warning-text' },
];

export default function DashboardPage() {
  return <AdminLayout>
    <AdminHeading title="System overview" description="Live user counts, active project workspaces, and local Ollama AI runtime health."
      action={<span className="pill teal mono">All core services operational</span>} />
    <div className="admin-stats">{stats.map(s => <section className="panel stat-card" key={s.label}>
      <div className="stat-label"><span>{s.label}</span><Icon name={s.icon} className={s.tone}/></div>
      <div className="stat-value">{s.value}</div><p>{s.detail}</p>
    </section>)}</div>
    <div className="dashboard-grid">
      <section className="panel">
        <div className="panel-heading heading-with-action"><div><h2>AI service health (Ollama)</h2><p>Endpoint <b className="mono">http://localhost:11434</b> · Local inference runtime</p></div><span className="chip approval">Ollama Online</span></div>
        <div className="model-grid">
          <div className="inset-card"><div className="inset-label"><span className="eyebrow">Primary LLM loaded</span><span className="teal-text">VRAM 6.2 GB</span></div><strong className="mono">llama3.1:8b-instruct-q4_K_M</strong><p>Extraction, prioritization, conflict analysis, BRD/SRS, UAT</p></div>
          <div className="inset-card"><div className="inset-label"><span className="eyebrow">Embedding model loaded</span><span className="teal-text">pgvector Ready</span></div><strong className="mono">nomic-embed-text:latest</strong><p>768-dim vectors · Duplicate threshold 0.85</p></div>
        </div>
        <div className="service-stats">
          {[['PostgreSQL + pgvector','Connected (4ms)','good-text'], ['DOCX / PDF','Worker Ready','good-text'], ['Failed AI jobs (24h)','2 timeouts','error-text']].map(([label, value, tone]) =>
            <div key={label}><p>{label}</p><strong className={tone}>{value}</strong></div>)}
        </div>
      </section>
      <section className="panel">
        <div className="panel-heading"><h2>Role breakdown</h2><p>ASP.NET Core Identity active accounts</p></div>
        <div className="role-list">{[['Business Analysts','9'],['Stakeholders / Customers','36'],['Administrators','3'],['Deactivated accounts','4']].map(([label, value]) => <div key={label}><span>{label}</span><span>{value}</span></div>)}</div>
        <Link className="secondary full inset-link" to="/admin/users">Manage users &amp; roles <Icon name="arrow"/></Link>
      </section>
    </div>
  </AdminLayout>;
}
