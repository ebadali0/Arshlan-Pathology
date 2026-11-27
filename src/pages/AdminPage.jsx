import { useState } from 'react';
import { LayoutDashboard, CalendarCheck, Users, Clock3, Search } from 'lucide-react';

const demoBookings = [
  { id:'AP-1001', name:'Demo Patient One', test:'Complete Blood Count (CBC)', date:'2026-11-29', status:'Pending' },
  { id:'AP-1002', name:'Demo Patient Two', test:'Thyroid Profile', date:'2026-11-30', status:'Confirmed' },
  { id:'AP-1003', name:'Demo Patient Three', test:'Lipid Profile', date:'2026-12-01', status:'Pending' }
];

export default function AdminPage() {
  const [filter,setFilter] = useState('');
  const rows = demoBookings.filter(b=>`${b.name} ${b.test} ${b.id}`.toLowerCase().includes(filter.toLowerCase()));
  return <section className="page-section admin-page"><div className="container"><div className="admin-heading"><div><span className="eyebrow">FRONTEND PREVIEW</span><h1>Admin dashboard</h1><p>Sample interface with fictional booking data. Authentication and database are not connected.</p></div><span className="demo-label">DEMO MODE</span></div><div className="admin-stats"><div><span><CalendarCheck/></span><small>Total requests</small><strong>03</strong></div><div><span><Clock3/></span><small>Pending</small><strong>02</strong></div><div><span><Users/></span><small>Patients</small><strong>03</strong></div><div><span><LayoutDashboard/></span><small>Confirmed</small><strong>01</strong></div></div><div className="admin-table-card"><div className="table-heading"><h2>Recent booking requests</h2><label className="admin-search"><Search size={16}/><input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Search requests"/></label></div><div className="table-scroll"><table><thead><tr><th>Request ID</th><th>Patient</th><th>Test</th><th>Date</th><th>Status</th></tr></thead><tbody>{rows.map(row=><tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.test}</td><td>{row.date}</td><td><span className={`status-pill ${row.status.toLowerCase()}`}>{row.status}</span></td></tr>)}</tbody></table>{!rows.length&&<p className="empty-table">No matching demo requests.</p>}</div></div></div></section>;
}
