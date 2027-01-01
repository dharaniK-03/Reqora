import { createContext, useContext, useState, type ReactNode } from 'react';

export type Stakeholder = { id: number; name: string; email: string; role: string; status: 'Active' | 'Invited'; links: string[] };
export type Project = {
  key: string; name: string; description: string; objectives: string[]; inScope: string; outScope: string;
  module: number; status: 'Gate Blocked' | 'In Progress' | 'Gate Approved' | 'Draft'; updated: string;
  stakeholderCount: number; stakeholders: Stakeholder[];
};

const people: Stakeholder[] = [
  { id: 1, name: 'Marcus Chen', email: 'marcus.chen@fincore.io', role: 'Compliance Lead', status: 'Active', links: ['REQ-014', 'REQ-019', 'REQ-022', 'REQ-027', 'REQ-031', 'REQ-032'] },
  { id: 2, name: 'David Park', email: 'david.park@fincore.io', role: 'Product Sponsor', status: 'Active', links: ['REQ-001','REQ-002','REQ-003','REQ-004','REQ-005','REQ-006','REQ-007','REQ-008','REQ-009'] },
  { id: 3, name: 'Priya Nair', email: 'priya.nair@fincore.io', role: 'Operations Representative', status: 'Invited', links: ['REQ-010','REQ-011','REQ-012','REQ-013'] },
];
export const requirements: Record<string, string> = {
  'REQ-014': 'Business Rule · Retain immutable payment audit logs for 7 years.',
  'REQ-019': 'Non-Functional · Enforce synchronous 3DS2 challenge for EU corporate cards.',
  'REQ-022': 'PCI-DSS Masking',
  'REQ-027': 'ACH Cutoff Window',
  ...Object.fromEntries(Array.from({ length: 13 }, (_, i) => [`REQ-${String(i + 1).padStart(3, '0')}`, 'Business requirement ' + (i + 1)])),
  'REQ-031': 'Payment reporting', 'REQ-032': 'Settlement reconciliation',
};
const seed: Project[] = [
  { key: 'PRJ-104', name: 'FinCore Payment Gateway Modernization', description: 'ISO-20022 compliant real-time payment gateway supporting corporate cards, ACH, and automated 3DS2 fraud screening.', objectives: ['Reduce checkout authorization latency below 350ms at p99.', 'Achieve PCI-DSS 4.0 and regional audit log retention compliance.', 'Eliminate manual reconciliation spreadsheets for finance operations.'], inScope: '• Card & ACH authorization APIs\n• 3DS2 challenge orchestration\n• Merchant settlement reporting\n• Immutable audit event stream', outScope: '• Cryptocurrency wallet settlement\n• Point-of-sale physical hardware terminals\n• Legacy ERP general ledger migration', module: 7, status: 'Gate Blocked', updated: '14m ago', stakeholderCount: 8, stakeholders: people },
  { key: 'PRJ-108', name: 'Claims Triage Portal', description: 'A portal for organizing and reviewing incoming claims.', objectives: [], inScope: '', outScope: '', module: 3, status: 'In Progress', updated: '2h ago', stakeholderCount: 6, stakeholders: [] },
  { key: 'PRJ-097', name: 'Warehouse Inventory Sync', description: 'Synchronize inventory information across warehouse systems.', objectives: [], inScope: '', outScope: '', module: 9, status: 'Gate Approved', updated: '1d ago', stakeholderCount: 5, stakeholders: [] },
  { key: 'PRJ-111', name: 'Vendor Onboarding Workflow', description: 'Coordinate vendor onboarding and stakeholder review.', objectives: [], inScope: '', outScope: '', module: 1, status: 'Draft', updated: '3d ago', stakeholderCount: 4, stakeholders: [] },
  { key: 'PRJ-112', name: 'Customer Service Portal', description: 'Centralize customer service requests.', objectives: [], inScope: '', outScope: '', module: 2, status: 'In Progress', updated: '4d ago', stakeholderCount: 3, stakeholders: [] },
];
type Store = { projects: Project[]; saveProject: (p: Project) => void; saveStakeholder: (key: string, s: Stakeholder) => void };
const Context = createContext<Store | null>(null);
export function ProjectProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState(seed);
  const saveProject = (p: Project) => setProjects(list => list.some(x => x.key === p.key) ? list.map(x => x.key === p.key ? p : x) : [p, ...list]);
  const saveStakeholder = (key: string, s: Stakeholder) => setProjects(list => list.map(p => p.key !== key ? p : {
    ...p, stakeholders: p.stakeholders.some(x => x.id === s.id) ? p.stakeholders.map(x => x.id === s.id ? s : x) : [...p.stakeholders, s],
    stakeholderCount: p.stakeholderCount + (p.stakeholders.some(x => x.id === s.id) ? 0 : 1),
  }));
  return <Context.Provider value={{ projects, saveProject, saveStakeholder }}>{children}</Context.Provider>;
}
export function useProjects() {
  const store = useContext(Context);
  if (!store) throw new Error('ProjectProvider is required');
  return store;
}
export const moduleNames = ['Project & Stakeholder Management', 'Requirement Submission', 'AI Extraction & Analysis', 'AI Requirement Prioritization', 'AI Conflict Detection', 'BRD & SRS Generation', 'Stakeholder Review & Approval', 'Development Artifact Generation', 'UAT Scenarios & Validation'];
export const moduleShort = ['Stakeholder Setup', 'Submissions', 'AI Extraction', 'Prioritization', 'Conflicts', 'BRD / SRS', 'Review & Approval', 'Dev Artifacts', 'UAT & Validation'];
