import { useState } from 'react';
import { Icon, type IconName } from '../../components/ui/Icon';
import { Workspace } from '../../components/ui/Shared';

type Item = { title: string; tag: string; icon: IconName; tone: string; category: number; description: string; project?: string; after?: string; time: string; action: string; unread?: boolean };
const initial: Item[] = [
  { title: 'AI job finished: Requirement Extraction (Module 3)', tag: 'AI Job', icon: 'sparkle', tone: 'ai', category: 3, description: 'Ollama extracted 18 structured requirements and flagged 2 potential duplicates in ', project: 'FinCore Payment Gateway', after: '.', time: '2026-12-14 14:15 · Duration 4.82s', action: 'Review results', unread: true },
  { title: 'SRS v1.2 rejected by Compliance Lead', tag: 'Rejection', icon: 'gavel', tone: 'rejection', category: 2, description: 'Marcus Chen rejected SRS Section 4.3 (Audit Retention) in ', project: 'FinCore Payment Gateway', after: '. Module 8 remains locked.', time: '2026-12-14 13:40', action: 'View feedback', unread: true },
  { title: 'New stakeholder submission received', tag: 'Submission', icon: 'inbox', tone: 'neutral', category: 1, description: 'Priya Nair submitted 3 business rules for ', project: 'Claims Triage Portal', after: ' via Stakeholder Portal.', time: '2026-12-14 11:22', action: 'Inspect' },
  { title: 'BRD v2.0 approved by Product Sponsor', tag: 'Approval', icon: 'badge', tone: 'approval', category: 2, description: 'David Park approved the Business Requirements Document for ', project: 'Warehouse Inventory Sync', after: '.', time: '2026-12-13 17:05', action: 'Open baseline' },
  { title: 'Document sent for review: BRD v1.4', tag: 'Review', icon: 'review', tone: 'review', category: 1, description: 'Sent to 4 stakeholders in ', project: 'FinCore Payment Gateway', after: ' for Module 7 sign-off.', time: '2026-12-13 14:10', action: 'Track status' },
  { title: 'New comment on SRS Section 3.1', tag: 'Comment', icon: 'comment', tone: 'neutral', category: 1, description: '“Please clarify whether 3DS2 fallback applies to corporate cards under $500.”', time: '2026-12-12 16:48', action: 'Reply' },
];
const categories = ['All', 'Submissions & Reviews', 'Approvals & Rejections', 'AI Jobs'];

export default function NotificationsPage() {
  const [items, setItems] = useState(initial);
  const [tab, setTab] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [reply, setReply] = useState('');
  const [replied, setReplied] = useState(false);
  const open = (i: number) => { setSelected(i); setReply(''); setReplied(false); setItems(list => list.map((item, n) => n === i ? { ...item, unread: false } : item)); };
  return <Workspace>
    <div className="notification-heading"><div><h1>Notifications</h1><p>Alerts for new submissions, document reviews, approvals, rejections, comments, and completed AI jobs.</p></div>
      <button className="secondary small-button" onClick={() => setItems(list => list.map(item => ({ ...item, unread: false })))}><Icon name="double"/> Mark all as read</button>
    </div>
    <div className="tabs notification-tabs" role="tablist" aria-label="Notification categories">
      {categories.map((category, i) => <button key={category} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}>{category} ({i === 0 ? items.length : items.filter(item => item.category === i).length})</button>)}
    </div>
    <div className="notification-list">
      {items.map((item, i) => (tab === 0 || item.category === tab) && <article className={'notification ' + (item.unread ? 'unread' : '')} key={item.title}>
        <span className={'notification-icon ' + item.tone}><Icon name={item.icon}/></span>
        <div className="notification-content"><div className="notification-title">{item.unread && <i className="unread-dot"/>}<strong>{item.title}</strong><span className={'chip ' + item.tone}>{item.tag}</span></div>
          <p>{item.description}{item.project && <b>{item.project}</b>}{item.after}</p><time className="mono">{item.time}</time>
        </div>
        <button className="text-button" onClick={() => open(i)}>{item.action}</button>
      </article>)}
    </div>
    {selected !== null && <div className="modal-backdrop" onClick={() => setSelected(null)}>
      <section className="panel detail-modal" role="dialog" aria-modal="true" aria-label="Notification details" onClick={e => e.stopPropagation()}>
        <div className="panel-heading"><h2>{items[selected].title}</h2><p className="mono">{items[selected].time}</p></div>
        <p>{items[selected].description}{items[selected].project}{items[selected].after}</p>
        {items[selected].tag === 'Comment' && <form className="form-stack" onSubmit={e => { e.preventDefault(); setReplied(true); }}><textarea aria-label="Reply" placeholder="Write a reply" value={reply} onChange={e => setReply(e.target.value)} required />{replied ? <p role="status">Reply saved for this preview.</p> : <button className="primary">Save reply</button>}</form>}
        <div className="form-actions"><button className="secondary" onClick={() => setSelected(null)}>Close</button></div>
      </section>
    </div>}
  </Workspace>;
}
