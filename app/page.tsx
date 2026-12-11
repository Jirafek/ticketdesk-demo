'use client';

import { useEffect, useMemo, useState } from 'react';
import { priorities, statuses, tickets, type Priority, type Status } from './tickets';

const storageKey = 'ticketdesk/statuses/v1';
type View = 'All tickets' | Status;
type Overrides = Record<string, Status>;
const views: readonly View[] = ['All tickets', ...statuses];

function readOverrides(): Overrides {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
    if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return {};
    const items = raw as Record<string, unknown>;
    return Object.fromEntries(tickets.flatMap(({id}) => {
      const status = items[id];
      return statuses.some(valid => valid === status) ? [[id, status as Status]] : [];
    }));
  } catch {
    return {};
  }
}

const slug = (s: string) => s.toLowerCase().replaceAll(' ', '-');

export default function Queue() {
  const [view, setView] = useState<View>('All tickets');
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState<Priority | ''>('');
  const [overrides, setOverrides] = useState<Overrides>({});
  const [notice, setNotice] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOverrides(readOverrides());
    setReady(true);
  }, []);

  const items = useMemo(() => tickets.map(item => ({...item, status: overrides[item.id] ?? item.status})), [overrides]);
  const counts = {'All tickets': items.length, Open: 0, 'In progress': 0, Resolved: 0};
  for (const item of items) counts[item.status]++;
  const q = search.trim().toLowerCase();
  const filtered = items.filter(item =>
    (view === 'All tickets' || item.status === view) &&
    (!priority || item.priority === priority) &&
    (!q || [item.id, item.subject, item.account, item.category].some(text => text.toLowerCase().includes(q))),
  );

  function changeStatus(id: string, status: Status) {
    const next = {...overrides, [id]: status};
    setOverrides(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setNotice(`${id} moved to ${status}.`);
    } catch {
      setNotice('Status changed for this session. Browser storage is unavailable.');
    }
  }
  function resetFilters() { setView('All tickets'); setSearch(''); setPriority(''); }

  return (
    <div className="workspace">
      <aside className="sidebar" aria-label="Workspace">
        <div className="brand"><span className="logomark" aria-hidden="true">T</span><div>Ticketdesk<small>SUPPORT WORKSPACE</small></div></div>
        <nav aria-label="Ticket views">
          <div className="navlabel">WORKSPACE</div>
          {views.map((label, i) => <button key={label} className={view === label ? 'active' : ''} aria-pressed={view === label} onClick={() => setView(label)}>
            <span className={`navicon symbol-${i}`} aria-hidden="true">{['▤','○','◷','✓'][i]}</span>
            <span>{label}</span><span className="navcount" aria-hidden="true">{counts[label]}</span>
          </button>)}
        </nav>
        <div className="sidefoot"><span className="demodot" aria-hidden="true"/><div>Demo workspace<small>Synthetic data only</small></div></div>
      </aside>

      <main className="main">
        <header className="mast"><span>Workspace <span aria-hidden="true">/</span> <strong>Support queue</strong></span><span className="demo">DEMO MODE</span></header>
        <section className="intro" aria-labelledby="title">
          <div className="eyebrow">SUPPORT OPERATIONS</div>
          <h1 id="title">Support queue</h1>
          <p>Search tickets, spot priorities, and move issues to resolution.</p>
        </section>
        <section className="metrics" aria-label="Queue totals">
          <div className="metric"><span>Open tickets</span><strong>{counts.Open}</strong><small>Awaiting triage</small></div>
          <div className="metric"><span>In progress</span><strong>{counts['In progress']}</strong><small>Being worked on</small></div>
          <div className="metric"><span>Resolved</span><strong>{counts.Resolved}</strong><small>Closed in this queue</small></div>
        </section>

        <section className="panel" aria-labelledby="queue-title">
          <div className="paneltop">
            <div><h2 id="queue-title">{view}</h2><p>{filtered.length} of {items.length} tickets</p></div>
            <div className="controls">
              <label className="search"><span aria-hidden="true">⌕</span><input type="search" aria-label="Search tickets" placeholder="Search tickets…" value={search} onChange={e => setSearch(e.target.value)}/></label>
              <label className="priority"><span className="sr-only">Filter by priority</span><select value={priority} onChange={(e) => setPriority(e.target.value as Priority | '')}>
                <option value="">All priorities</option>{priorities.map(item => <option key={item}>{item}</option>)}
              </select></label>
            </div>
          </div>
          <div className="tablewrap" tabIndex={0} role="region" aria-label="Ticket table">
            <table>
              <thead><tr><th scope="col">Ticket</th><th scope="col">Priority</th><th scope="col">Status</th><th scope="col">Updated</th></tr></thead>
              <tbody>{filtered.map(item => <tr key={item.id}>
                <th scope="row"><div className="ticket"><span className={`avatar avatar-${Number(item.id.slice(-1)) % 4}`} aria-hidden="true">{item.initials}</span><div>
                  <strong>{item.subject}</strong><small>{item.id} · {item.account} · {item.category}</small>
                </div></div></th>
                <td><span className={`badge ${slug(item.priority)}`}><span aria-hidden="true"/> {item.priority}</span></td>
                <td><select disabled={!ready} className={`status ${slug(item.status)}`} aria-label={`Status for ${item.id}`} value={item.status} onChange={e => changeStatus(item.id, e.target.value as Status)}>
                  {statuses.map(item => <option key={item}>{item}</option>)}
                </select></td>
                <td className="date">{item.updated}</td>
              </tr>)}</tbody>
            </table>
          </div>
          {filtered.length === 0 && <div className="empty"><strong>No matching tickets</strong><p>Try a different search or clear the filters.</p><button onClick={resetFilters}>Clear filters</button></div>}
          <footer>Changes are saved in this browser only.</footer>
        </section>
        <div className="sr-only" role="status">{notice}</div>
      </main>
    </div>
  );
}
