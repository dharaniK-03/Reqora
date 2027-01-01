import { useState } from 'react';
import AdminLayout, { AdminHeading } from './AdminLayout';

const calls = [
  { time: '2026-12-14 14:15:02', actor: 'Elena Vance', module: 'Module 3', operation: 'Extract & Classify (18 items)', model: 'llama3.1:8b', duration: '4.82s', outcome: 'Succeeded' },
  { time: '2026-12-14 13:52:41', actor: 'Elena Vance', module: 'Module 6', operation: 'Generate SRS Draft', model: 'llama3.1:8b', duration: '60.00s', outcome: 'Failed', error: 'Ollama HTTP timeout after 60.0s (JSON schema validation aborted)' },
  { time: '2026-12-14 12:10:19', actor: 'System Worker', module: 'Module 3', operation: 'Embed & Duplicate Check', model: 'nomic-embed-text', duration: '0.64s', outcome: 'Succeeded' },
  { time: '2026-12-14 11:04:55', actor: 'Amira Patel', module: 'Module 5', operation: 'Conflict Detection', model: 'llama3.1:8b', duration: '3.19s', outcome: 'Succeeded' },
];
const audit = [
  ['2026-12-14 13:40:12', 'Marcus Chen (Stakeholder)', 'Rejected document', 'SRS v1.2 · FinCore Gateway'],
  ['2026-12-14 10:12:04', 'Soren Lindqvist (Admin)', 'Updated similarity threshold to 0.85', 'System Configuration'],
  ['2026-12-14 09:30:44', 'Elena Vance (BA)', 'Invited stakeholder', 'priya.nair@fincore.io'],
];

export default function LogsPage() {
  const [tab, setTab] = useState<'ai' | 'audit'>('ai');
  const [module, setModule] = useState('All modules');
  const [outcome, setOutcome] = useState('All outcomes');
  const filtered = calls.filter(c => (module === 'All modules' || c.module === module) && (outcome === 'All outcomes' || c.outcome === outcome));
  return <AdminLayout>
    <AdminHeading title="Audit & AI usage log" description="Track user actions across projects and inspect Ollama AI inference calls, durations, and failures."/>
    <div className="tabs log-tabs" role="tablist" aria-label="Log type">
      <button role="tab" aria-selected={tab === 'ai'} onClick={() => setTab('ai')}>AI Usage &amp; Failures</button>
      <button role="tab" aria-selected={tab === 'audit'} onClick={() => setTab('audit')}>User Audit Trail</button>
    </div>
    {tab === 'ai' ? <>
      <div className="table-toolbar log-toolbar"><div className="toolbar-filters">
        <select aria-label="Filter by module" value={module} onChange={e => setModule(e.target.value)}>{['All modules', 'Module 3', 'Module 4', 'Module 5', 'Module 6'].map(v => <option key={v}>{v}</option>)}</select>
        <select aria-label="Filter by outcome" value={outcome} onChange={e => setOutcome(e.target.value)}>{['All outcomes', 'Succeeded', 'Failed'].map(v => <option key={v}>{v}</option>)}</select>
      </div><span className="mono count-label">Showing {filtered.length} recent Ollama calls</span></div>
      <div className="table-wrap"><table className="admin-table log-table"><thead><tr>{['Timestamp','Triggered by','Operation','Model','Duration','Outcome'].map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{filtered.map(c => <tr key={c.time} className={c.error ? 'failed-row' : ''}>
          <td className="mono table-mono">{c.time}</td><td>{c.actor}</td><td>{c.module} · {c.operation}{c.error && <span className="table-sub mono error-text">Error: {c.error}</span>}</td>
          <td className="mono table-mono">{c.model}</td><td className={'mono table-mono ' + (c.error ? 'error-text' : '')}>{c.duration}</td>
          <td><span className={'chip ' + (c.error ? 'status-failed' : 'status-active')}>{c.outcome}</span></td>
        </tr>)}{!filtered.length && <tr><td colSpan={6}>No matching calls.</td></tr>}</tbody>
      </table></div>
    </> : <div className="table-wrap"><table className="admin-table"><thead><tr>{['Timestamp','Actor','Action','Target'].map(h => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{audit.map(row => <tr key={row[0]}>{row.map((v, i) => <td key={i} className={i === 0 ? 'mono table-mono' : ''}>{v}</td>)}</tr>)}</tbody>
    </table></div>}
  </AdminLayout>;
}
