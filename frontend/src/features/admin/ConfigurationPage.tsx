import { useState } from 'react';
import { Field } from '../../components/ui/Shared';
import { Icon } from '../../components/ui/Icon';
import AdminLayout, { AdminHeading } from './AdminLayout';

const templates = [
  { name: 'Standard BRD Template', type: 'BRD', sections: ['Business Background', 'Objectives', 'Scope', 'Stakeholders', 'Existing Processes', 'Proposed Solution', 'Business Requirements', 'Rules & Constraints', 'Success Criteria'] },
  { name: 'IEEE-Aligned SRS Template', type: 'SRS', sections: ['System Purpose & Scope', 'Product Overview', 'User Roles', 'Functional Requirements', 'NFRs', 'External Interfaces', 'Data Requirements', 'Business Rules', 'Constraints'] },
];

export default function ConfigurationPage() {
  const [endpoint, setEndpoint] = useState('http://localhost:11434');
  const [model, setModel] = useState('llama3.1:8b-instruct-q4_K_M');
  const [embedding, setEmbedding] = useState('nomic-embed-text:latest');
  const [threshold, setThreshold] = useState(0.85);
  const [terms, setTerms] = useState(['fast', 'user-friendly', 'etc.', 'asap', 'seamless', 'robust']);
  const [term, setTerm] = useState('');
  const [schemas, setSchemas] = useState(templates.map(t => t.sections));
  const [editing, setEditing] = useState<number | null>(null);
  const [schemaText, setSchemaText] = useState('');
  const [message, setMessage] = useState('');
  const addTerm = () => {
    const value = term.trim();
    if (value && !terms.some(t => t.toLowerCase() === value.toLowerCase())) setTerms(list => [...list, value]);
    setTerm('');
  };
  return <AdminLayout>
    <AdminHeading title="System configuration" description="Configure local Ollama models, pgvector duplicate-similarity thresholds, ambiguity rules, and BRD/SRS templates."
      action={<button className="primary" onClick={() => setMessage('Configuration saved for this preview session.')}>Save configuration</button>} />
    {message && <p role="status" className="admin-message">{message}</p>}
    <div className="config-stack">
      <section className="panel">
        <div className="panel-heading heading-with-action"><div><h2>Ollama AI runtime &amp; models</h2><p>Direct HTTP connection used by ASP.NET Core for structured JSON inference.</p></div>
          <button className="secondary inset-button" onClick={() => setMessage('Connection test is a preview. No request was sent.')}>Test connection</button></div>
        <div className="config-fields">
          <Field label="Ollama endpoint URL"><input className="mono" value={endpoint} onChange={e => setEndpoint(e.target.value)}/></Field>
          <div className="two-col">
            <Field label="Reasoning & generation model"><input className="mono" value={model} onChange={e => setModel(e.target.value)}/></Field>
            <Field label="Embedding model (pgvector)"><input className="mono" value={embedding} onChange={e => setEmbedding(e.target.value)}/></Field>
          </div>
        </div>
      </section>
      <div className="two-col config-pair">
        <section className="panel">
          <div className="panel-heading"><h2>Duplicate-similarity threshold</h2><p>Cosine similarity floor in pgvector to flag duplicate requirements in Module 3.</p></div>
          <div className="range-label"><label htmlFor="threshold">Similarity threshold</label><strong className="mono">{threshold.toFixed(2)}</strong></div>
          <input id="threshold" className="range-input" type="range" min="0.50" max="0.99" step="0.01" value={threshold} onChange={e => setThreshold(Number(e.target.value))}/>
          <div className="range-ticks mono"><span>0.50 (Broad)</span><span>0.85 (Recommended)</span><span>0.99 (Strict)</span></div>
        </section>
        <section className="panel">
          <div className="panel-heading"><h2>Ambiguity word list</h2><p>Terms flagged automatically during Module 3 quality assessment.</p></div>
          <div className="term-list">{terms.map(t => <button key={t} className="term-chip mono" onClick={() => setTerms(list => list.filter(x => x !== t))} aria-label={'Remove ' + t}>{t} ×</button>)}</div>
          <form className="term-form" onSubmit={e => { e.preventDefault(); addTerm(); }}><input className="mono" aria-label="Ambiguous term" placeholder="Add ambiguous term..." value={term} onChange={e => setTerm(e.target.value)}/><button className="secondary inset-button">Add</button></form>
        </section>
      </div>
      <section className="panel">
        <div className="panel-heading"><h2>BRD &amp; SRS document templates</h2><p>Default section schemas used by Module 6 generation and DOCX / PDF export.</p></div>
        <div className="model-grid">{templates.map((t, i) => <div className="inset-card template-card" key={t.type}>
          <div className="inset-label"><strong>{t.name}</strong><span className="teal-text mono">{schemas[i].length} sections</span></div>
          <p>{schemas[i].join(', ')}.</p><button className="text-button" onClick={() => { setEditing(i); setSchemaText(schemas[i].join('\n')); }}>Edit {t.type} schema</button>
        </div>)}</div>
      </section>
    </div>
    {editing !== null && <div className="modal-backdrop" onClick={() => setEditing(null)}><section className="panel detail-modal" role="dialog" aria-modal="true" aria-label="Edit document schema" onClick={e => e.stopPropagation()}>
      <h2>Edit {templates[editing].type} schema</h2>
      <form className="form-stack" onSubmit={e => { e.preventDefault(); const index = editing; setSchemas(list => list.map((s, i) => i === index ? schemaText.split('\n').map(v => v.trim()).filter(Boolean) : s)); setEditing(null); }}>
        <Field label="Sections, one per line"><textarea value={schemaText} onChange={e => setSchemaText(e.target.value)} required/></Field>
        <div className="form-actions"><button type="button" className="secondary" onClick={() => setEditing(null)}>Cancel</button><button className="primary">Apply</button></div>
      </form>
    </section></div>}
  </AdminLayout>;
}
