'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './admin.module.css';

// ── TYPES ─────────────────────────────────────────────────────────────────────

type PageName = 'overview' | 'buyers' | 'suppliers' | 'partners';
type LeadStatus = 'new' | 'contacted' | 'qualified' | 'onboarded' | 'rejected' | 'archived';

interface BuyerRow { id: string; org_name: string; contact_name: string; email: string; country: string; buyer_type: string; product_need: string; status: LeadStatus; created_at: string; }
interface SupplierRow { id: string; business_name: string; contact_name: string; email: string; category: string; province: string; status: LeadStatus; created_at: string; }
interface PartnerRow { id: string; org_name: string; contact_name: string; email: string; member_count: string; status: LeadStatus; created_at: string; }
interface Stats { buyers: { total: number; new: number }; suppliers: { total: number; new: number }; partners: { total: number; new: number }; }
interface ChartData { dailyBuyers: {day:string;count:number}[]; dailySuppliers: {day:string;count:number}[]; topCountries: {country:string;count:number}[]; topCategories: {category:string;count:number}[]; statusBreakdown: {type:string;status:string;count:number}[]; }

const STATUSES: LeadStatus[] = ['new','contacted','qualified','onboarded','rejected','archived'];
const STATUS_COLORS: Record<string,string> = { new:'#60A5FA', contacted:'#FCD34D', qualified:'#A78BFA', onboarded:'#4ADE80', rejected:'#FCA5A5', archived:'#888' };

function esc(s: unknown) { return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function fmtDate(iso: string) { return new Date(iso).toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'}); }
function badgeCls(s: LeadStatus) { return `${styles.badge} ${styles[`badge_${s}`]}`; }

// ── MINI BAR CHART ─────────────────────────────────────────────────────────────
function MiniBarChart({ data, color = '#C8102E', label }: { data: {day:string;count:number}[]; color?: string; label: string }) {
  if (!data.length) return <div className={styles.chartEmpty}>No data yet</div>;
  const max = Math.max(...data.map(d => d.count), 1);
  const last7 = data.slice(-14);
  return (
    <div className={styles.miniChart}>
      <div className={styles.chartLabel}>{label}</div>
      <div className={styles.chartBars}>
        {last7.map((d, i) => (
          <div key={i} className={styles.chartBarWrap} title={`${d.day}: ${d.count}`}>
            <div className={styles.chartBar} style={{ height: `${(d.count / max) * 100}%`, background: color }} />
          </div>
        ))}
      </div>
      <div className={styles.chartTotal}>{data.reduce((a,b) => a+b.count, 0)} total (14d)</div>
    </div>
  );
}

// ── HORIZONTAL BAR CHART ───────────────────────────────────────────────────────
function HBarChart({ data, keyField, label }: { data: {[k:string]:number|string}[]; keyField: string; label: string }) {
  if (!data.length) return <div className={styles.chartEmpty}>No data yet</div>;
  const max = Math.max(...(data as any[]).map((d: any) => d.count as number), 1);
  return (
    <div className={styles.hBarChart}>
      <div className={styles.chartLabel}>{label}</div>
      {(data as any[]).slice(0, 8).map((d: any, i: number) => (
        <div key={i} className={styles.hBarRow}>
          <div className={styles.hBarKey}>{d[keyField]}</div>
          <div className={styles.hBarTrack}>
            <div className={styles.hBarFill} style={{ width: `${(d.count / max) * 100}%` }} />
          </div>
          <div className={styles.hBarCount}>{d.count}</div>
        </div>
      ))}
    </div>
  );
}

// ── STATUS DONUT ───────────────────────────────────────────────────────────────
function StatusPills({ breakdown, type }: { breakdown: {type:string;status:string;count:number}[]; type: string }) {
  const rows = breakdown.filter(b => b.type === type);
  const total = rows.reduce((a,b) => a+b.count, 0);
  if (!total) return <div className={styles.chartEmpty}>No data yet</div>;
  return (
    <div className={styles.statusPills}>
      {STATUSES.map(s => {
        const row = rows.find(r => r.status === s);
        const count = row?.count ?? 0;
        const pct = total ? Math.round((count/total)*100) : 0;
        return (
          <div key={s} className={styles.pill}>
            <div className={styles.pillDot} style={{ background: STATUS_COLORS[s] }} />
            <span className={styles.pillLabel}>{s}</span>
            <span className={styles.pillCount}>{count}</span>
            <span className={styles.pillPct}>{pct}%</span>
          </div>
        );
      })}
    </div>
  );
}

// ── TOAST ─────────────────────────────────────────────────────────────────────
function Toast({ msg, error }: { msg: string; error?: boolean }) {
  return <div className={`${styles.toast} ${msg ? styles.toastShow : ''} ${error ? styles.toastError : ''}`}>{msg}</div>;
}

// ── STATUS SELECT ─────────────────────────────────────────────────────────────
function StatusSelect({ type, id, current, token, onUpdate }: { type: string; id: string; current: LeadStatus; token: string; onUpdate: (msg: string, err?: boolean) => void; }) {
  const [val, setVal] = useState<LeadStatus>(current);
  async function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value as LeadStatus;
    setVal(next);
    try {
      const res = await fetch(`/api/admin/leads/${type}?id=${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ status: next }) });
      if (!res.ok) throw new Error();
      onUpdate(`Status updated to "${next}"`);
    } catch { onUpdate('Update failed.', true); setVal(current); }
  }
  return <select className={styles.statusSelect} value={val} onChange={handleChange}>{STATUSES.map(s => <option key={s} value={s}>{s}</option>)}</select>;
}

// ── ADMIN APP ─────────────────────────────────────────────────────────────────
export default function AdminPage() {
  const [token, setToken] = useState('');
  const [authed, setAuthed] = useState(false);
  const [loginErr, setLoginErr] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [adminName, setAdminName] = useState('');
  const [page, setPage] = useState<PageName>('overview');
  const [toast, setToast] = useState('');
  const [toastErr, setToastErr] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [charts, setCharts] = useState<ChartData | null>(null);
  const [overviewTime, setOverviewTime] = useState('');
  const [recentBuyers, setRecentBuyers] = useState<BuyerRow[]>([]);
  const [recentSuppliers, setRecentSuppliers] = useState<SupplierRow[]>([]);
  const [buyers, setBuyers] = useState<BuyerRow[]>([]);
  const [suppliers, setSuppliers] = useState<SupplierRow[]>([]);
  const [partners, setPartners] = useState<PartnerRow[]>([]);
  const [buyerFilter, setBuyerFilter] = useState('');
  const [supplierFilter, setSupplierFilter] = useState('');
  const [partnerFilter, setPartnerFilter] = useState('');
  const [searchQ, setSearchQ] = useState('');

  function showToast(msg: string, err = false) { setToast(msg); setToastErr(err); setTimeout(() => setToast(''), 3200); }

  useEffect(() => {
    const stored = localStorage.getItem('canatrado_token');
    if (!stored) return;
    try {
      const payload = JSON.parse(atob(stored.split('.')[1]));
      if (payload.exp * 1000 > Date.now()) { setToken(stored); setAdminName(payload.username); setAuthed(true); }
      else localStorage.removeItem('canatrado_token');
    } catch { localStorage.removeItem('canatrado_token'); }
  }, []);

  async function doLogin() {
    setLoginErr(false);
    try {
      const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      localStorage.setItem('canatrado_token', data.token);
      setToken(data.token); setAdminName(username); setAuthed(true);
    } catch { setLoginErr(true); }
  }

  function doLogout() { localStorage.removeItem('canatrado_token'); setToken(''); setAuthed(false); setPassword(''); }

  const loadStats = useCallback(async () => {
    if (!token) return;
    const res = await fetch('/api/admin/stats', { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    setStats(data.stats); setCharts(data.charts);
    setRecentBuyers(data.recent.buyers); setRecentSuppliers(data.recent.suppliers);
    setOverviewTime(`Updated: ${new Date().toLocaleTimeString('en-CA',{hour:'2-digit',minute:'2-digit'})}`);
  }, [token]);

  const loadLeads = useCallback(async (type: string, filter: string) => {
    if (!token) return;
    const url = `/api/admin/leads/${type}${filter ? `?status=${filter}` : ''}`;
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    if (type === 'buyers') setBuyers(data.leads);
    if (type === 'suppliers') setSuppliers(data.leads);
    if (type === 'partners') setPartners(data.leads);
  }, [token]);

  useEffect(() => {
    if (!authed) return;
    loadStats();
    loadLeads('buyers', ''); loadLeads('suppliers', ''); loadLeads('partners', '');
  }, [authed]); // eslint-disable-line

  async function exportCSV(type: string) {
    const res = await fetch(`/api/admin/export/${type}`, { headers: { Authorization: `Bearer ${token}` } });
    const blob = await res.blob();
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `canatrado_${type}_${Date.now()}.csv`; a.click();
    showToast(`${type} exported`);
  }

  function applyFilter(type: PageName, f: string) {
    if (type === 'buyers') { setBuyerFilter(f); loadLeads('buyers', f); }
    if (type === 'suppliers') { setSupplierFilter(f); loadLeads('suppliers', f); }
    if (type === 'partners') { setPartnerFilter(f); loadLeads('partners', f); }
  }

  // ── LOGIN ──────────────────────────────────────────────────────────────────
  if (!authed) return (
    <div className={styles.loginScreen}>
      <div className={styles.loginCard}>
        <div className={styles.loginLogo}>Cana<em>trado</em></div>
        <div className={styles.loginSub}>🍁 Admin Dashboard · Authorized Access Only</div>
        <div className={styles.field}><label>Username</label><input type="text" value={username} placeholder="Admin username" onChange={e => setUsername(e.target.value)} onKeyDown={e => e.key==='Enter'&&doLogin()} autoComplete="username" /></div>
        <div className={styles.field}><label>Password</label><input type="password" value={password} placeholder="••••••••••••" onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key==='Enter'&&doLogin()} autoComplete="current-password" /></div>
        <button className={styles.btnLogin} onClick={doLogin}>Sign In to Dashboard</button>
        {loginErr && <p className={styles.loginError}>Invalid credentials. Please try again.</p>}
      </div>
    </div>
  );

  const totalLeads = (stats?.buyers.total ?? 0) + (stats?.suppliers.total ?? 0) + (stats?.partners.total ?? 0);
  const totalNew   = (stats?.buyers.new ?? 0)   + (stats?.suppliers.new ?? 0)   + (stats?.partners.new ?? 0);

  // ── DASHBOARD ─────────────────────────────────────────────────────────────
  return (
    <div className={styles.app}>
      {/* SIDEBAR */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <div className={styles.wordmark}>Cana<em>trado</em></div>
          <div className={styles.sidebarSub}>Admin Dashboard</div>
        </div>
        <nav className={styles.navSection}>
          <div className={styles.navSectionLabel}>Navigation</div>
          {(['overview','buyers','suppliers','partners'] as PageName[]).map(p => (
            <button key={p} className={`${styles.navItem} ${page===p?styles.navActive:''}`} onClick={()=>setPage(p)}>
              <span className={styles.navIcon}>{p==='overview'?'▦':p==='buyers'?'🌍':p==='suppliers'?'🍁':'🤝'}</span>
              {p.charAt(0).toUpperCase()+p.slice(1)}
              {stats && (stats[p as keyof Stats] as {new:number}|undefined)?.new ? (
                <span className={styles.navBadge}>{(stats[p as keyof Stats] as {new:number}).new}</span>
              ) : null}
            </button>
          ))}
        </nav>
        <div className={styles.sidebarMetrics}>
          <div className={styles.sidebarMetricLabel}>Platform Total</div>
          <div className={styles.sidebarMetricN}>{totalLeads.toLocaleString()}</div>
          <div className={styles.sidebarMetricSub}>leads collected</div>
          {totalNew > 0 && <div className={styles.sidebarNewBadge}>+{totalNew} new today</div>}
        </div>
        <div className={styles.sidebarFooter}>
          <div className={styles.adminInfo}>Signed in as {adminName}</div>
          <button className={styles.logoutBtn} onClick={doLogout}>Sign Out</button>
        </div>
      </aside>

      {/* MAIN */}
      <main className={styles.main}>

        {/* OVERVIEW */}
        {page === 'overview' && (
          <div>
            <div className={styles.pageHeader}>
              <div>
                <h1 className={styles.pageTitle}>Dashboard Overview</h1>
                <div className={styles.pageSub}>{overviewTime || 'Loading data…'}</div>
              </div>
              <button className={styles.refreshBtn} onClick={loadStats}>↻ Refresh</button>
            </div>

            {/* KPI CARDS */}
            <div className={styles.kpiRow}>
              {[
                { label: '🌍 Total Buyers',    total: stats?.buyers.total,    newCount: stats?.buyers.new,    color: '#3B82F6' },
                { label: '🍁 Total Suppliers', total: stats?.suppliers.total, newCount: stats?.suppliers.new, color: '#C8102E' },
                { label: '🤝 Total Partners',  total: stats?.partners.total,  newCount: stats?.partners.new,  color: '#B8912A' },
                { label: '📊 Total Leads',     total: totalLeads,             newCount: totalNew,             color: '#22C55E' },
              ].map(s => (
                <div key={s.label} className={styles.kpiCard} style={{ '--kpi-color': s.color } as React.CSSProperties}>
                  <div className={styles.kpiLabel}>{s.label}</div>
                  <div className={styles.kpiNum}>{s.total ?? '—'}</div>
                  {!!s.newCount && <div className={styles.kpiNew}>+{s.newCount} new</div>}
                </div>
              ))}
            </div>

            {/* CHARTS ROW */}
            <div className={styles.chartsRow}>
              <div className={styles.chartCard}>
                <MiniBarChart data={charts?.dailyBuyers ?? []} color="#3B82F6" label="Buyer Signups — Last 14 Days" />
              </div>
              <div className={styles.chartCard}>
                <MiniBarChart data={charts?.dailySuppliers ?? []} color="#C8102E" label="Supplier Signups — Last 14 Days" />
              </div>
            </div>

            <div className={styles.chartsRow}>
              <div className={styles.chartCard}>
                <HBarChart data={charts?.topCountries ?? []} keyField="country" label="Top Buyer Countries" />
              </div>
              <div className={styles.chartCard}>
                <HBarChart data={charts?.topCategories ?? []} keyField="category" label="Top Supplier Categories" />
              </div>
            </div>

            {/* STATUS BREAKDOWN */}
            <div className={styles.chartsRow}>
              <div className={styles.chartCard}>
                <div className={styles.chartLabel}>Buyer Pipeline</div>
                <StatusPills breakdown={charts?.statusBreakdown ?? []} type="buyer" />
              </div>
              <div className={styles.chartCard}>
                <div className={styles.chartLabel}>Supplier Pipeline</div>
                <StatusPills breakdown={charts?.statusBreakdown ?? []} type="supplier" />
              </div>
              <div className={styles.chartCard}>
                <div className={styles.chartLabel}>Partner Pipeline</div>
                <StatusPills breakdown={charts?.statusBreakdown ?? []} type="partner" />
              </div>
            </div>

            {/* RECENT TABLES */}
            <div className={styles.overviewGrid}>
              <div>
                <div className={styles.miniLabel}>Recent Buyers</div>
                <div className={styles.tableWrap}><table className={styles.table}>
                  <thead><tr><th>Organization</th><th>Country</th><th>Status</th></tr></thead>
                  <tbody>
                    {!recentBuyers.length ? <tr><td colSpan={3} className={styles.empty}>No buyers yet</td></tr>
                      : recentBuyers.map(r => <tr key={r.id}><td className={styles.truncate}>{esc(r.org_name)}</td><td>{esc(r.country)}</td><td><span className={badgeCls(r.status)}>{r.status}</span></td></tr>)}
                  </tbody>
                </table></div>
              </div>
              <div>
                <div className={styles.miniLabel}>Recent Suppliers</div>
                <div className={styles.tableWrap}><table className={styles.table}>
                  <thead><tr><th>Business</th><th>Province</th><th>Status</th></tr></thead>
                  <tbody>
                    {!recentSuppliers.length ? <tr><td colSpan={3} className={styles.empty}>No suppliers yet</td></tr>
                      : recentSuppliers.map(r => <tr key={r.id}><td className={styles.truncate}>{esc(r.business_name)}</td><td>{esc(r.province||'—')}</td><td><span className={badgeCls(r.status)}>{r.status}</span></td></tr>)}
                  </tbody>
                </table></div>
              </div>
            </div>
          </div>
        )}

        {/* BUYERS TABLE */}
        {page === 'buyers' && (
          <div>
            <div className={styles.pageHeader}>
              <div><h1 className={styles.pageTitle}>Buyer Inquiries</h1><div className={styles.pageSub}>Organizations and individuals sourcing from Canada</div></div>
              <input className={styles.searchInput} placeholder="Search buyers…" value={searchQ} onChange={e=>setSearchQ(e.target.value)} />
            </div>
            <div className={styles.toolbar}>
              <div className={styles.filterTabs}>
                {['','new','contacted','qualified','onboarded'].map(f => (
                  <button key={f} className={`${styles.filterTab} ${buyerFilter===f?styles.filterActive:''}`} onClick={()=>applyFilter('buyers',f)}>{f||'All'}</button>
                ))}
              </div>
              <div className={styles.toolbarRight}>
                <button className={styles.refreshBtn} onClick={()=>loadLeads('buyers',buyerFilter)}>↻</button>
                <button className={styles.exportBtn} onClick={()=>exportCSV('buyers')}>⬇ CSV</button>
              </div>
            </div>
            <div className={styles.tableWrap}><table className={styles.table}>
              <thead><tr><th>Organization</th><th>Contact</th><th>Email</th><th>Country</th><th>Type</th><th>Need</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                {!buyers.length ? <tr><td colSpan={8} className={styles.empty}>No leads found</td></tr>
                  : buyers.filter(r => !searchQ || r.org_name.toLowerCase().includes(searchQ.toLowerCase()) || r.email.toLowerCase().includes(searchQ.toLowerCase()) || r.country.toLowerCase().includes(searchQ.toLowerCase())).map(r => (
                  <tr key={r.id}>
                    <td className={styles.truncate}>{esc(r.org_name)}</td>
                    <td>{esc(r.contact_name)}</td>
                    <td><a href={`mailto:${esc(r.email)}`} className={styles.emailLink}>{esc(r.email)}</a></td>
                    <td>{esc(r.country)}</td>
                    <td>{esc(r.buyer_type||'—')}</td>
                    <td className={styles.truncate}>{esc(r.product_need||'—')}</td>
                    <td>{fmtDate(r.created_at)}</td>
                    <td><StatusSelect type="buyers" id={r.id} current={r.status} token={token} onUpdate={showToast} /></td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          </div>
        )}

        {/* SUPPLIERS TABLE */}
        {page === 'suppliers' && (
          <div>
            <div className={styles.pageHeader}>
              <div><h1 className={styles.pageTitle}>Canadian Suppliers</h1><div className={styles.pageSub}>Canadian businesses registered to export</div></div>
              <input className={styles.searchInput} placeholder="Search suppliers…" value={searchQ} onChange={e=>setSearchQ(e.target.value)} />
            </div>
            <div className={styles.toolbar}>
              <div className={styles.filterTabs}>
                {['','new','contacted','qualified','onboarded'].map(f => (
                  <button key={f} className={`${styles.filterTab} ${supplierFilter===f?styles.filterActive:''}`} onClick={()=>applyFilter('suppliers',f)}>{f||'All'}</button>
                ))}
              </div>
              <div className={styles.toolbarRight}>
                <button className={styles.refreshBtn} onClick={()=>loadLeads('suppliers',supplierFilter)}>↻</button>
                <button className={styles.exportBtn} onClick={()=>exportCSV('suppliers')}>⬇ CSV</button>
              </div>
            </div>
            <div className={styles.tableWrap}><table className={styles.table}>
              <thead><tr><th>Business Name</th><th>Contact</th><th>Email</th><th>Category</th><th>Province</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                {!suppliers.length ? <tr><td colSpan={7} className={styles.empty}>No leads found</td></tr>
                  : suppliers.filter(r => !searchQ || r.business_name.toLowerCase().includes(searchQ.toLowerCase()) || r.email.toLowerCase().includes(searchQ.toLowerCase())).map(r => (
                  <tr key={r.id}>
                    <td className={styles.truncate}>{esc(r.business_name)}</td>
                    <td>{esc(r.contact_name)}</td>
                    <td><a href={`mailto:${esc(r.email)}`} className={styles.emailLink}>{esc(r.email)}</a></td>
                    <td>{esc(r.category||'—')}</td>
                    <td>{esc(r.province||'—')}</td>
                    <td>{fmtDate(r.created_at)}</td>
                    <td><StatusSelect type="suppliers" id={r.id} current={r.status} token={token} onUpdate={showToast} /></td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          </div>
        )}

        {/* PARTNERS TABLE */}
        {page === 'partners' && (
          <div>
            <div className={styles.pageHeader}>
              <div><h1 className={styles.pageTitle}>Partnership Requests</h1><div className={styles.pageSub}>Trade associations and government agencies</div></div>
            </div>
            <div className={styles.toolbar}>
              <div className={styles.filterTabs}>
                {['','new','contacted','onboarded'].map(f => (
                  <button key={f} className={`${styles.filterTab} ${partnerFilter===f?styles.filterActive:''}`} onClick={()=>applyFilter('partners',f)}>{f||'All'}</button>
                ))}
              </div>
              <div className={styles.toolbarRight}>
                <button className={styles.refreshBtn} onClick={()=>loadLeads('partners',partnerFilter)}>↻</button>
                <button className={styles.exportBtn} onClick={()=>exportCSV('partners')}>⬇ CSV</button>
              </div>
            </div>
            <div className={styles.tableWrap}><table className={styles.table}>
              <thead><tr><th>Organization</th><th>Contact</th><th>Email</th><th>Members</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                {!partners.length ? <tr><td colSpan={6} className={styles.empty}>No leads found</td></tr>
                  : partners.map(r => (
                  <tr key={r.id}>
                    <td className={styles.truncate}>{esc(r.org_name)}</td>
                    <td>{esc(r.contact_name)}</td>
                    <td><a href={`mailto:${esc(r.email)}`} className={styles.emailLink}>{esc(r.email)}</a></td>
                    <td>{esc(r.member_count||'—')}</td>
                    <td>{fmtDate(r.created_at)}</td>
                    <td><StatusSelect type="partners" id={r.id} current={r.status} token={token} onUpdate={showToast} /></td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          </div>
        )}

      </main>
      <Toast msg={toast} error={toastErr} />
    </div>
  );
}
