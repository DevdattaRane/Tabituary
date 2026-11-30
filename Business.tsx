import { lazy, Suspense, useEffect, useId, useRef, useState } from 'react';
import { getFunerals, getMemorial } from './data';
import Scene from './Scene';
import { RotateCw, Eye, ArrowLeft, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import './business.css';

type Package = 'economy' | 'premium' | 'enterprise';
type Coffin = 'cardboard' | 'wood' | 'gold' | 'carbon-fibre';
type Datum = { label: string; value: number };

const count = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 1 });
const rupee = (n: number) => '₹' + n.toLocaleString('en-IN');

const tiers: Record<Package, { title: string; price: number; features: string[]; coffin: Coffin }> = {
  economy: {
    title: 'Free',
    price: 0,
    coffin: 'cardboard',
    features: ['One fictional funeral per month', 'Basic tombstone', 'Cardboard coffin', 'Standard emotional closure'],
  },
  premium: {
    title: 'Pro RIP',
    price: 499,
    coffin: 'gold',
    features: [
      'Unlimited fictional funerals',
      'Personalized AI-style eulogies',
      'Golden coffin',
      'Premium grief analytics',
      'Priority access to the afterlife',
    ],
  },
  enterprise: {
    title: 'Enterprise',
    price: 4999,
    coffin: 'carbon-fibre',
    features: [
      'Mass funerals (up to 50 tabs)',
      'Dedicated cemetery section',
      'Organization-level grief analytics',
      'Carbon-fibre coffins',
      'Enterprise-grade emotional infrastructure',
      'Dedicated Bereavement Success Manager',
    ],
  },
};

const models: { id: Coffin; title: string; finish: string; alias: string; tier: Package }[] = [
  { id: 'cardboard', title: 'The Humble Carton', finish: 'Folded industrial kraft with reinforced seams', alias: 'Budget Closure', tier: 'economy' },
  { id: 'wood', title: 'The Sovereign Mahogany', finish: 'Dark polished wood grain with brass hardware', alias: 'Traditional Departure', tier: 'premium' },
  { id: 'gold', title: 'The Gilded Reliquary', finish: 'Brushed 24k antique gold with hand-turned handles', alias: 'Executive Afterlife', tier: 'premium' },
  { id: 'carbon-fibre', title: 'The Carbon Sarcophagus', finish: 'Precision woven carbon with matte titanium trims', alias: 'Scalable Bereavement Infrastructure', tier: 'enterprise' },
];

const extras = [
  { id: 'platinum', title: 'Platinum coffin finish', price: 999 },
  { id: 'plaque', title: 'RAM memorial plaque', price: 149 },
  { id: 'flowers', title: 'Digital flower arrangement', price: 99 },
  { id: 'narration', title: 'Premium funeral narration', price: 199 },
  { id: 'storage', title: 'Extended afterlife storage', price: 299 },
  { id: 'priority', title: 'Priority resurrection rejection', price: 49 },
];

function PageHead({ sup, title, children }: { sup: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="biz-head">
      <span className="biz-kicker">{sup}</span>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </header>
  );
}

// ==========================================
// 1. COFFIN ATELIER & CYLINDRICAL CAROUSEL
// ==========================================
function Pricing() {
  const [modelIndex, setModelIndex] = useState(2); // default gold
  const [lidOpen, setLidOpen] = useState(false);
  const [tier, setTier] = useState<Package>('premium');
  const [addons, setAddons] = useState<string[]>([]);

  const chosen = models[modelIndex];
  const plan = tiers[tier];

  const handleSelectModel = (idx: number) => {
    const nextIdx = (idx + 4) % 4;
    setModelIndex(nextIdx);
    setTier(models[nextIdx].tier);
    setLidOpen(false);
  };

  return (
    <article className="biz">
      <PageHead sup="Haute Bereavement Collection MMXXVI" title="The Coffin Atelier">
        Explore our handcrafted vessels designed to grant distinction to the digitally departed.
      </PageHead>

      <div className="biz-showroom">
        {/* Left: 3D Cylindrical Showroom Canvas */}
        <div className="biz-showcase">
          <div className="biz-caption">
            <span>Cylindrical Inspection</span>
            <span>MODEL 0{modelIndex + 1} / 04</span>
          </div>

          <div className="biz-scene" style={{ height: '440px', position: 'relative' }}>
            <Scene kind="coffin" coffinId={chosen.id} open={lidOpen} />
          </div>

          <div className="biz-model">
            <span className="biz-kicker">{chosen.alias}</span>
            <h2>{chosen.title}</h2>
            <p>{chosen.finish}</p>
          </div>

          <div className="biz-controls">
            <button onClick={() => setLidOpen(!lidOpen)} aria-pressed={lidOpen}>
              <Eye size={14} /> {lidOpen ? 'Close Lid' : 'Open Lid & Inspect Interior'}
            </button>
            <button onClick={() => handleSelectModel(modelIndex - 1)}>
              <ArrowLeft size={14} /> Previous Casket
            </button>
            <button onClick={() => handleSelectModel(modelIndex + 1)}>
              Next Casket <ArrowRight size={14} />
            </button>
          </div>

          {/* Direct Model Selection Bar */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginTop: '0.5rem' }}>
            {models.map((m, i) => (
              <button
                key={m.id}
                className="biz-swatch"
                aria-pressed={i === modelIndex}
                onClick={() => handleSelectModel(i)}
                style={{ justifyContent: 'center' }}
              >
                {m.title.split(' ')[1] || m.title}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Plan Configurator */}
        <section className="biz-plan">
          <span className="biz-kicker">Fictional Subscription Tiers</span>
          <div className="biz-tabs" role="group" aria-label="Funeral package">
            {(Object.keys(tiers) as Package[]).map((p) => (
              <button
                key={p}
                aria-pressed={p === tier}
                onClick={() => {
                  setTier(p);
                  const found = models.findIndex((m) => m.id === tiers[p].coffin);
                  if (found !== -1) setModelIndex(found);
                }}
              >
                {tiers[p].title}
              </button>
            ))}
          </div>

          <h2>{plan.title}</h2>
          <div className="biz-price">
            {rupee(plan.price)}
            <small> / month</small>
          </div>
          <ul>
            {plan.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <details>
            <summary>Optional bespoke add-ons</summary>
            <div className="biz-extras">
              {extras.map((x) => (
                <label key={x.id}>
                  <input
                    type="checkbox"
                    checked={addons.includes(x.id)}
                    onChange={(e) =>
                      setAddons(e.target.checked ? [...addons, x.id] : addons.filter((id) => id !== x.id))
                    }
                  />
                  {x.title}
                  <b>{rupee(x.price)}</b>
                </label>
              ))}
            </div>
          </details>

          <div className="biz-total">
            <span>Simulated First-Month Total</span>
            <b>
              {rupee(
                plan.price +
                  extras.filter((x) => addons.includes(x.id)).reduce((a, x) => a + x.price, 0)
              )}
            </b>
          </div>

          <a
            className="biz-cta"
            href={`#arrange?package=${tier}&coffin=${chosen.id}&addons=${addons.join(',')}`}
          >
            Choose Your Closure <span>→</span>
          </a>
          <small>
            All packages, subscriptions and transactions are fictional. No refunds after emotional closure.
          </small>
        </section>
      </div>
    </article>
  );
}

// ==========================================
// 2. GRIEF ANALYTICS & RECHARTS / METRICS
// ==========================================
const colors = ['#d4b473', '#aa7f51', '#8b7667', '#7f5560', '#839487', '#a1a9b4'];

function Legend({ data }: { data: Datum[] }) {
  return (
    <ul className="biz-legend">
      {data.map((d, i) => (
        <li key={d.label}>
          <i style={{ background: colors[i % colors.length] }} />
          {d.label}
          <b>{count(d.value)}</b>
        </li>
      ))}
    </ul>
  );
}

function Bars({ data, unit = '' }: { data: Datum[]; unit?: string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="biz-bars">
      {data.map((d, i) => (
        <div key={d.label}>
          <div>
            <span>{d.label}</span>
            <b>
              {count(d.value)}
              {unit}
            </b>
          </div>
          <i style={{ width: (d.value / max) * 100 + '%', background: colors[i % colors.length] }} />
        </div>
      ))}
    </div>
  );
}

function Donut({ data }: { data: Datum[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  let edge = 0;
  return (
    <div className="biz-donutwrap">
      <div
        className="biz-donut"
        aria-hidden="true"
        style={{
          background:
            'conic-gradient(' +
            data
              .map((d, i) => {
                const start = edge;
                edge += (d.value / (total || 1)) * 100;
                return colors[i % colors.length] + ' ' + start + '% ' + edge + '%';
              })
              .join(',') +
            ')',
        }}
      >
        <span>{count(total)}</span>
      </div>
      <Legend data={data} />
    </div>
  );
}

function LineChart({ data, log = false, unit = 'funerals' }: { data: Datum[]; log?: boolean; unit?: string }) {
  const id = useId().replace(/:/g, '');
  const [active, setActive] = useState<number | null>(null);
  const selected = active === null ? data.length - 1 : Math.min(active, data.length - 1);
  const x = (i: number) => 6 + (i * 88) / Math.max(1, data.length - 1);
  const val = (n: number) => (log ? Math.log10(Math.max(1, n)) : n);
  const min = log ? Math.floor(Math.min(...data.map((d) => val(d.value)))) : 0;
  const max = Math.max(min + 1, ...data.map((d) => val(d.value)));
  const y = (i: number) => 80 - ((val(data[i].value) - min) / (max - min)) * 70;
  const path = data.map((_, i) => (i ? 'L' : 'M') + x(i) + ' ' + y(i)).join(' ');

  return (
    <div className="biz-plot">
      <div className="biz-plotread" aria-live="polite">
        {data[selected].label}{' '}
        <b>
          {count(data[selected].value)} {unit}
        </b>
      </div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={id} x2="0" y2="1">
            <stop stopColor="#d0aa68" stopOpacity=".32" />
            <stop offset="1" stopColor="#d0aa68" stopOpacity=".01" />
          </linearGradient>
        </defs>
        {[10, 27.5, 45, 62.5, 80].map((v) => (
          <line
            key={v}
            x1="0"
            x2="100"
            y1={v}
            y2={v}
            stroke="#625640"
            strokeOpacity=".43"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path d={path + ' L' + x(data.length - 1) + ' 80 L6 80 Z'} fill={'url(#' + id + ')'} />
        <path d={path} fill="none" stroke="#d6b573" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="biz-points">
        {data.map((d, i) => (
          <button
            key={i}
            title={d.label + ' · ' + count(d.value) + ' ' + unit}
            aria-label={d.label + ', ' + count(d.value) + ' ' + unit}
            onFocus={() => setActive(i)}
            onPointerEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            style={{ left: x(i) + '%', top: y(i) + '%' }}
          />
        ))}
      </div>
      <div className="biz-axis">
        <span>{data[0].label}</span>
        <span>{data.at(-1)?.label}</span>
      </div>
      {log && <small>Logarithmic scale · Annual funerals</small>}
    </div>
  );
}

function Metrics({ items }: { items: [string, string][] }) {
  return (
    <dl className="biz-metrics">
      {items.map(([a, b]) => (
        <div key={a}>
          <dt>{a}</dt>
          <dd>{b}</dd>
        </div>
      ))}
    </dl>
  );
}

function Chart({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="biz-chart">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function grouped(values: string[]) {
  const map = new Map<string, number>();
  for (const v of values) map.set(v, (map.get(v) || 0) + 1);
  return [...map].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
}

function dateText(d: Date) {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' });
}

function Analytics() {
  const [demo, setDemo] = useState(false);
  const [period, setPeriod] = useState(0);

  const all = getFunerals().filter((f) => f.status === 'completed' && Boolean(f.isDemo) === demo);
  const now = new Date();
  const cutoff = new Date(now);
  cutoff.setHours(0, 0, 0, 0);
  cutoff.setDate(cutoff.getDate() - period + 1);

  const filtered = all.filter((f) => !period || new Date(f.completedAt || f.createdAt) >= cutoff);
  const total = filtered.length;
  const lifespan = filtered.reduce((s, f) => s + f.normalizedAgeMinutes, 0);
  const ram = filtered.reduce((s, f) => s + f.estimatedRamMB, 0);
  const counts = filtered.reduce(
    (s, f) => {
      const m = getMemorial(f.id);
      return [s[0] + m.flowers, s[1] + m.candles, s[2] + m.respects, s[3] + m.resurrectionAttempts];
    },
    [0, 0, 0, 0]
  );
  const causes = grouped(filtered.map((f) => f.causeOfDeath));
  const packages = grouped(filtered.map((f) => tiers[f.packageId].title));

  const start = new Date(
    period ? cutoff : Math.min(now.getTime(), ...filtered.map((f) => new Date(f.completedAt || f.createdAt).getTime()))
  );
  start.setHours(0, 0, 0, 0);
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);

  const bins = Math.min(7, Math.max(1, Math.round((+end - +start) / 86400000)));
  const span = (+end - +start) / bins;
  const trend = Array.from({ length: bins }, (_, i) => ({
    label: dateText(new Date(+start + i * span)),
    value: 0,
  }));
  for (const f of filtered) {
    const idx = Math.min(
      bins - 1,
      Math.max(0, Math.floor((+new Date(f.completedAt || f.createdAt) - +start) / span))
    );
    trend[idx].value++;
  }

  const attachment = filtered.map((f) => Math.min(100, Math.round(9 * Math.log2(1 + f.normalizedAgeMinutes / 1440))));
  const avg = attachment.reduce((s, n) => s + n, 0) / (total || 1);
  const comparison = [
    { label: 'Passing interest', value: attachment.filter((v) => v < 30).length },
    { label: 'Fondly remembered', value: attachment.filter((v) => v >= 30 && v < 60).length },
    { label: 'Emotionally load-bearing', value: attachment.filter((v) => v >= 60).length },
  ];

  return (
    <article className="biz">
      <PageHead sup="Department of Emotional Intelligence" title="Grief Analytics">
        A statistical accounting of your browser’s bereavement and volatile memory liberation.
      </PageHead>
      <div className="biz-filter">
        <label>
          Record source
          <select value={demo ? 'demo' : 'local'} onChange={(e) => setDemo(e.target.value === 'demo')}>
            <option value="local">Your local records</option>
            <option value="demo">Fictional demonstration data</option>
          </select>
        </label>
        <label>
          Reporting period
          <select value={period} onChange={(e) => setPeriod(Number(e.target.value))}>
            <option value="0">All time</option>
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
          </select>
        </label>
      </div>
      <div className="biz-sectionlabel">
        {demo ? 'Fictional demonstration data' : 'Your local records'} · {period ? 'Last ' + period + ' days' : 'All time'}
      </div>
      <Metrics
        items={[
          ['Tabs buried', count(total)],
          ['Completed ceremonies', count(total)],
          ['Average lifespan', total ? count(lifespan / total / 1440) + ' d' : '—'],
          ['Estimated RAM freed', count(ram) + ' MB'],
        ]}
      />
      {total === 0 ? (
        <section className="biz-empty">
          <h2>{all.length ? 'No burials in this reporting period.' : 'Your browser has not yet experienced a documented tragedy.'}</h2>
          <p>{all.length ? 'Select a longer reporting period to see the archive.' : 'Complete a funeral or explore the fictional demonstration records.'}</p>
          <a className="biz-cta" href="#arrange">
            Arrange a Funeral →
          </a>
        </section>
      ) : (
        <>
          <div className="biz-chartgrid">
            <Chart title="Funerals over time">
              <LineChart data={trend} />
            </Chart>
            <Chart title="Causes of death">
              <Bars data={causes} />
            </Chart>
            <Chart title="Service distribution">
              <Donut data={packages} />
            </Chart>
            <Chart title="Estimated RAM by memorial">
              <Bars
                data={[...filtered]
                  .sort((a, b) => b.estimatedRamMB - a.estimatedRamMB)
                  .map((f) => ({ label: f.title + ' · ' + f.graveId, value: f.estimatedRamMB }))}
                unit=" MB"
              />
            </Chart>
          </div>
          <h2 className="biz-sub">Memorial Register</h2>
          <Metrics
            items={[
              ['Flowers placed', count(counts[0])],
              ['Candles lit', count(counts[1])],
              ['Respects paid [F]', count(counts[2])],
              ['Resurrection attempts', count(counts[3])],
            ]}
          />
          <div className="biz-chartgrid">
            <Chart title="Emotional attachment heuristic">
              <span className="biz-kicker">Fictional metric · Tab lifespan log</span>
              <Bars data={comparison} />
            </Chart>
            <Chart title="Department of Emotional Intelligence Findings">
              <p>
                The primary recorded cause of death is <strong>{causes[0]?.label || 'Accidental Cmd+W'}</strong>. The Department
                recommends opening another tutorial window immediately.
              </p>
              <p>
                Attachment index <b>{count(avg)}/100</b> · Estimated procrastination{' '}
                <b>{count((lifespan / 60) * 0.05)} hours</b> · Collective digital grief{' '}
                <b>{count(total + counts[0] + counts[1] + counts[2])} units</b> · Productivity gain <b>0%</b>.
              </p>
            </Chart>
          </div>
        </>
      )}
    </article>
  );
}

// ==========================================
// 3. INVESTOR RELATIONS & BOARDROOM OF AFTERLIFE
// ==========================================
const projections: Datum[] = [
  { label: '2026', value: 10000 },
  { label: '2027', value: 250000 },
  { label: '2028', value: 2500000 },
  { label: '2029', value: 25000000 },
  { label: '2030', value: 250000000 },
];
const amounts = [100000, 1000000, 10000000, 100000000];

function Investor() {
  const [amount, setAmount] = useState(amounts[1]);
  const [receipt, setReceipt] = useState<{ amount: number; date: string } | null>(() => {
    try {
      const r = JSON.parse(localStorage.getItem('tabituary:v1:investor') || 'null');
      return r && amounts.includes(r.amount) && typeof r.date === 'string' ? r : null;
    } catch {
      return null;
    }
  });
  const simulator = useRef<HTMLSelectElement>(null);
  const [serial, setSerial] = useState(0);

  function confirm() {
    const r = { amount, date: new Date().toISOString() };
    setReceipt(r);
    setSerial((s) => s + 1);
    try {
      localStorage.setItem('tabituary:v1:investor', JSON.stringify(r));
    } catch {}
  }

  return (
    <article className="biz biz-investor">
      <PageHead
        sup="The Boardroom of the Afterlife · Pitch Deck"
        title="Invest in the inevitable."
      >
        Every browser tab will eventually die. We intend to monetize that certainty.
      </PageHead>
      <button
        className="biz-cta"
        onClick={() => {
          simulator.current?.focus();
          simulator.current?.scrollIntoView({ block: 'center' });
        }}
      >
        Become an Investor <span>↘</span>
      </button>

      <div className="biz-sectionlabel">Fictional Hackathon Investor Data</div>
      <Metrics
        items={[
          ['Company valuation', '$1.2B'],
          ['Annual revenue', '$0'],
          ['Addressable tab deaths', '14.7T'],
          ['Resurrection failure rate', '100%'],
        ]}
      />

      <div className="biz-chartgrid">
        <Chart title="Projected annual funerals">
          <span className="biz-kicker">Invented projections · 2026–2030</span>
          <LineChart log data={projections} />
        </Chart>
        <Chart title="The Business Model">
          <ol className="biz-lines">
            <li>Recurring subscriptions for individual mourners (FaaS).</li>
            <li>Haute horlogerie-grade coffin upgrades for distinguished tabs.</li>
            <li>Virtual flowers, brass plaques and digital memorial add-ons.</li>
            <li>Enterprise packages for mass tab funerals (up to 50 tabs).</li>
            <li>Fictional afterlife infrastructure services.</li>
          </ol>
          <blockquote>“Every tab closure is a customer acquisition event.”</blockquote>
        </Chart>
      </div>

      <section className="biz-chart biz-landscape">
        <span className="biz-kicker">Competitive landscape</span>
        <h2>The Browser Aftercare Market</h2>
        <div tabIndex={0} role="region" aria-label="Competitive comparison">
          <table>
            <thead>
              <tr>
                {['Capability', 'Chrome', 'Safari', 'Firefox', 'Tabituary'].map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Opens tabs', 'Yes', 'Yes', 'Yes', 'No'],
                ['Closes tabs', 'Yes', 'Yes', 'Yes', 'Simulated'],
                ['Conducts funerals', 'No', 'No', 'No', 'Yes'],
                ['Provides emotional closure', 'Not offered', 'Not offered', 'Not offered', 'Allegedly'],
                ['Monetizes digital grief', 'No', 'No', 'No', 'Entire business model'],
              ].map(([c, v1, v2, v3, t]) => (
                <tr key={c}>
                  <th scope="row">{c}</th>
                  <td>{v1}</td>
                  <td>{v2}</td>
                  <td>{v3}</td>
                  <td>{t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="biz-simulator">
        <div>
          <span className="biz-kicker">Fictional investment simulator</span>
          <h2>Reserve your share of eternity.</h2>
          <p>Select an imaginary capital commitment. No money changes hands.</p>
        </div>
        <div>
          <label>
            Simulated commitment
            <select
              ref={simulator}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
            >
              {amounts.map((n) => (
                <option key={n} value={n}>
                  ${count(n)}
                </option>
              ))}
            </select>
          </label>
          <button className="biz-cta" onClick={confirm}>
            Confirm fictional investment →
          </button>
        </div>
        {receipt && (
          <div className="biz-receipt" role="status" key={serial}>
            <span className="biz-seal" aria-hidden="true">
              T
            </span>
            <div>
              <span className="biz-kicker">Fictional investment acknowledged</span>
              <h3>${count(receipt.amount)}</h3>
              <p>Congratulations. You now own a completely imaginary percentage of the afterlife.</p>
            </div>
          </div>
        )}
      </section>
    </article>
  );
}

export default function Business({ page }: { page: string }) {
  if (page === 'pricing') return <Pricing />;
  if (page === 'analytics') return <Analytics />;
  return <Investor />;
}
