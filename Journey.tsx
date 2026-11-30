import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { ReactNode, FormEvent } from 'react';
import {
  getFunerals,
  getMemorial,
  newDraft,
  saveDraft,
  complete,
  visit,
  getTabs,
  closeTab,
  elegy,
  coffins,
  causes,
  allowed,
  prices,
  packageNames,
  addOns,
  storageUnavailable,
} from './data';
import type { Funeral, CoffinId, PackageId, AgeUnit, FuneralStatus } from './data';
import Scene from './Scene';
import './journey.css';

const go = (route: string) => {
  location.hash = route;
};
const date = (v: string) =>
  new Date(v).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });

const steps = ['Identify the Departed', 'Funeral Package', 'Coffin Selection', 'Final Arrangements'];
const progression: FuneralStatus[] = ['draft', 'details entered', 'package selected', 'coffin selected'];

function currentDraft() {
  const f = getFunerals().filter((r) => !r.isDemo && !['completed', 'cancelled'].includes(r.status)).at(-1) || newDraft();
  const params = new URLSearchParams(location.hash.split('?')[1]);
  const tier = params.get('package') as PackageId;
  if (Object.prototype.hasOwnProperty.call(prices, tier)) {
    f.packageId = tier;
    f.coffinId = allowed[tier].includes(f.coffinId) ? f.coffinId : allowed[tier][0];
    f.addOns = (params.get('addons') || '').split(',').filter((id) => Object.prototype.hasOwnProperty.call(addOns, id));
    if (f.status !== 'draft') f.status = 'details entered';
  }
  return f;
}

export function Arrange() {
  const [f, setF] = useState(currentDraft);
  const [step, setStep] = useState(() => Math.max(0, Math.min(3, progression.indexOf(f.status))));
  const [inspect, setInspect] = useState<CoffinId>(f.coffinId);
  const [notice, setNotice] = useState('');
  const [sample, setSample] = useState('');
  const [batch, setBatch] = useState(1);
  const [narrate, setNarrate] = useState(false);
  const [momentumRotate, setMomentumRotate] = useState(0);

  const tabs = getTabs().filter((t) => t.status === 'active');
  const patch = (changes: Partial<Funeral>) => {
    const next = { ...f, ...changes };
    saveDraft(next);
    setF(next);
  };
  const amount = prices[f.packageId] + f.addOns.reduce((sum, id) => sum + (addOns[id]?.[1] || 0), 0);

  function selectSample(id: string) {
    const tab = tabs.find((t) => t.id === id);
    if (!tab) return;
    closeTab(id, f.id);
    patch({
      title: tab.title,
      ageUnit: 'days',
      ageValue: tab.simulatedAge,
      estimatedRamMB: tab.simulatedRamMB,
      causeOfDeath: causes[2],
      lastWords: 'I thought you would come back.',
    });
    setSample('');
    setNotice('A digital casualty has been detected and detached onto the ceremonial table.');
    setMomentumRotate((r) => r + Math.PI / 2);
  }

  function next(e: FormEvent) {
    e.preventDefault();
    if (step === 0 && !f.title.trim()) {
      setNotice('Enter a tab title.');
      return;
    }
    if (step === 2 && !allowed[f.packageId].includes(inspect)) {
      setNotice('Choose a coffin included in your package.');
      return;
    }
    const values: Partial<Funeral> = { status: progression[step + 1], title: f.title.trim() };
    if (step === 2) {
      values.coffinId = inspect;
      values.eulogy = elegy(f);
    }
    patch(values);
    setStep(step + 1);
    setNotice('');
  }

  function start() {
    const next = {
      ...f,
      status: 'ready for ceremony' as const,
      eulogy: elegy(f),
      elapsed: 0,
      batchTitles:
        f.packageId === 'enterprise'
          ? Array.from({ length: batch - 1 }, (_, i) => f.title + ' · simulated tab ' + (i + 2))
          : [],
    };
    saveDraft(next);
    go('ceremony/' + f.id);
  }

  return (
    <section className="journey" style={{ position: 'relative' }}>
      <header className="j-head">
        <small>The Preparation Chamber · Sacred Registration</small>
        <h1>Enter the Departed Tab</h1>
        <p>Register the particulars of a digital companion before eternal loading.</p>
      </header>

      <nav aria-label="Registration steps" className="j-steps">
        {steps.map((s, i) => (
          <button
            key={s}
            disabled={i > step}
            aria-current={i === step ? 'step' : undefined}
            onClick={() => {
              setStep(i);
              setNotice('');
            }}
          >
            <b>0{i + 1}</b>
            {s}
          </button>
        ))}
      </nav>

      <div className="j-grid">
        {/* Left: Functional Intake form */}
        <div className="j-panel">
          <small>
            REGISTRAR’S ALTAR · 0{step + 1} / 04
          </small>
          <h2>{steps[step]}</h2>

          {step === 0 && (
            <div className="j-samples">
              <label>
                Simulated Browser
                <select value={sample} onChange={(e) => setSample(e.target.value)}>
                  <option value="">Select a sample casualty</option>
                  {tabs.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title} ({t.simulatedAge}d · {t.simulatedRamMB}MB)
                    </option>
                  ))}
                </select>
              </label>
              <button type="button" disabled={!sample} onClick={() => selectSample(sample)}>
                × Close Sample Tab (Cmd+W)
              </button>
            </div>
          )}

          <form onSubmit={next}>
            {step === 0 && (
              <>
                <label>
                  Tab Title
                  <input
                    required
                    maxLength={160}
                    value={f.title}
                    onChange={(e) => patch({ title: e.target.value })}
                    placeholder="E.g. Learn Python in 10 Hours"
                  />
                </label>
                <div className="j-fields">
                  <label>
                    Age at Departure
                    <input
                      type="number"
                      required
                      min="0"
                      value={f.ageValue}
                      onChange={(e) => patch({ ageValue: e.target.valueAsNumber })}
                    />
                  </label>
                  <label>
                    Time Unit
                    <select
                      value={f.ageUnit}
                      onChange={(e) => patch({ ageUnit: e.target.value as AgeUnit })}
                    >
                      {['minutes', 'hours', 'days', 'years'].map((u) => (
                        <option key={u}>{u}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <label>
                  Cause of Death
                  <input
                    list="j-causes"
                    required
                    value={f.causeOfDeath}
                    onChange={(e) => patch({ causeOfDeath: e.target.value })}
                  />
                  <datalist id="j-causes">
                    {causes.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </datalist>
                </label>
                <label>
                  Estimated RAM (MB)
                  <input
                    type="number"
                    required
                    min="0"
                    value={f.estimatedRamMB}
                    onChange={(e) => patch({ estimatedRamMB: e.target.valueAsNumber })}
                  />
                </label>
                <label>
                  Last Words (Optional)
                  <textarea
                    maxLength={500}
                    value={f.lastWords}
                    onChange={(e) => patch({ lastWords: e.target.value })}
                    placeholder="“I thought you would come back…”"
                  />
                </label>
              </>
            )}

            {step === 1 && (
              <>
                <p>Select your tier. All pricing is fictional for Uselessathon.</p>
                {(Object.keys(prices) as PackageId[]).map((id) => (
                  <label className="j-choice" key={id}>
                    <input
                      type="radio"
                      name="tier"
                      checked={f.packageId === id}
                      onChange={() => {
                        patch({ packageId: id, coffinId: allowed[id][0] });
                        setInspect(allowed[id][0]);
                      }}
                    />
                    <span>
                      {packageNames[id]}
                      <small>{allowed[id].map((c) => coffins[c]).join(' · ')}</small>
                    </span>
                    <b>₹{prices[id].toLocaleString()}</b>
                  </label>
                ))}
              </>
            )}

            {step === 2 && (
              <>
                <p>Inspect our 4 ceremonial vessels. Package includes {allowed[f.packageId].map((c) => coffins[c]).join(' and ')}.</p>
                {(Object.keys(coffins) as CoffinId[]).map((c, i) => (
                  <label className="j-choice" key={c}>
                    <input
                      type="radio"
                      name="material"
                      checked={inspect === c}
                      onChange={() => setInspect(c)}
                    />
                    <span>
                      {coffins[c]}
                      <small>
                        {
                          ['Budget Closure', 'Traditional Departure', 'Executive Afterlife', 'Scalable Bereavement Infrastructure'][i]
                        }
                      </small>
                    </span>
                    <i>{allowed[f.packageId].includes(c) ? 'Included' : 'Exhibit'}</i>
                  </label>
                ))}
              </>
            )}

            {step < 3 && (
              <div className="j-actions">
                {step > 0 && (
                  <button type="button" onClick={() => setStep(step - 1)}>
                    Back
                  </button>
                )}
                <button className="j-primary" type="submit">
                  {step === 0 ? 'Choose Package' : step === 1 ? 'Inspect Coffins' : 'Prepare Eulogy'} →
                </button>
              </div>
            )}
          </form>

          {step === 3 && (
            <>
              <h3>{f.title}</h3>
              <p>
                {f.ageValue} {f.ageUnit} · {coffins[f.coffinId]} casket · {packageNames[f.packageId]} · ₹
                {amount.toLocaleString()} fictional total
              </p>
              <label style={{ display: 'block', margin: '1rem 0 0.5rem', fontSize: '0.85rem', color: 'var(--stone)' }}>
                Eulogy Tone
                <select
                  value={f.tone}
                  onChange={(e) => patch({ tone: e.target.value, eulogy: elegy({ ...f, tone: e.target.value }) })}
                  style={{ display: 'block', width: '100%', marginTop: '0.3rem' }}
                >
                  {['Emotional', 'Corporate', 'Shakespearean-inspired', 'Developer', 'Overdramatic'].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <blockquote style={{ fontFamily: 'var(--font-editorial)', fontStyle: 'italic', margin: '1rem 0', color: 'var(--gold-bright)' }}>
                "{elegy(f)}"
              </blockquote>
              <button className="j-primary" onClick={start} style={{ width: '100%', marginTop: '1.5rem' }}>
                Proceed to Eternal Loading →
              </button>
            </>
          )}

          {notice && <p role="status" style={{ marginTop: '1rem', color: 'var(--gold-bright)', fontSize: '0.85rem' }}>{notice}</p>}
        </div>

        {/* Right: Interactive 3D Altar Preview with Spring Click Momentum */}
        <aside className="j-preview">
          <div style={{ height: '380px', position: 'relative' }}>
            <Scene
              kind="coffin"
              coffinId={step === 2 ? inspect : f.coffinId}
              title={f.title || 'Tab Preview'}
              rotation={momentumRotate}
            />
          </div>
          <div className="j-caption">
            <div>
              <small>CEREMONIAL ALTAR PREVIEW</small>
              <h3>{coffins[step === 2 ? inspect : f.coffinId]} Casket</h3>
            </div>
            <button
              className="control-btn"
              onClick={() => setMomentumRotate((r) => r + Math.PI / 4)}
              title="Click momentum rotation"
            >
              Rotate 45°
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Arrange;
