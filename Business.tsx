import { lazy, Suspense, useEffect, useId, useRef, useState } from 'react'
import { getFunerals, getMemorial } from './data'
import './business.css'

const Scene = lazy(() => import('./Scene'))
type Package = 'economy' | 'premium' | 'enterprise'
type Coffin = 'cardboard' | 'wood' | 'gold' | 'carbon-fibre'
type Datum = { label: string; value: number }
const count = (n: number) => n.toLocaleString('en-US',{maximumFractionDigits:1})
const rupee = (n: number) => '₹' + n.toLocaleString('en-IN')
const tiers: Record<Package, {title:string; price:number; features:string[]; coffin:Coffin}> = {
  economy:{title:'Free',price:0,coffin:'cardboard',features:['One fictional funeral per month','Basic tombstone','Cardboard coffin','Standard emotional closure']},
  premium:{title:'Pro RIP',price:499,coffin:'gold',features:['Unlimited fictional funerals','Personalized AI-style eulogies','Golden coffin','Premium grief analytics','Priority access to the afterlife']},
  enterprise:{title:'Enterprise',price:4999,coffin:'carbon-fibre',features:['Mass funerals','Dedicated cemetery','Organization-level grief analytics','Carbon-fibre coffins','Enterprise-grade emotional infrastructure','Dedicated Bereavement Success Manager']},
}
const models:{id:Coffin;title:string;finish:string;alias:string;tier:Package}[] = [
  {id:'cardboard',title:'Cardboard',finish:'Corrugated kraft with folded seams',alias:'Budget Closure',tier:'economy'},
  {id:'wood',title:'Mahogany',finish:'Polished dark wood with antique gold hardware',alias:'Traditional Departure',tier:'premium'},
  {id:'gold',title:'Antique gold',finish:'Brushed gold with a polished ornamental rim',alias:'Executive Afterlife',tier:'premium'},
  {id:'carbon-fibre',title:'Carbon fibre',finish:'Woven carbon with precision metal fittings',alias:'Scalable Bereavement Infrastructure',tier:'enterprise'},
]
const extras = [
  {id:'platinum',title:'Platinum coffin finish',price:999},{id:'plaque',title:'RAM memorial plaque',price:149},
  {id:'flowers',title:'Digital flower arrangement',price:99},{id:'narration',title:'Premium funeral narration',price:199},
  {id:'storage',title:'Extended afterlife storage',price:299},{id:'priority',title:'Priority resurrection rejection',price:49},
]
function PageHead({sup,title,children}:{sup:string;title:string;children?:React.ReactNode}) {
  return <header className="biz-head"><span className="biz-kicker">{sup}</span><h1>{title}</h1>{children && <p>{children}</p>}</header>
}
function Carousel({selected, choose}:{selected:number;choose:(n:number)=>void}){
  const drag = useRef<number | null>(null)
  const consumeClick = useRef(false)
  const [turn,setTurn] = useState(0)
  const last = useRef(selected)
  useEffect(()=>{const diff = (selected-last.current+4)%4;setTurn(t=>t+(diff>2?diff-4:diff));last.current=selected},[selected])
  const step=(n:number)=>choose((selected+n+models.length)%models.length)
  return <div className="biz-carousel" role="group" aria-label="Coffin model carousel" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}}}>
    <button aria-label="Previous coffin" className="biz-arrow" onClick={()=>step(-1)}>←</button>
    <div className="biz-cylinder" onPointerDown={e=>{drag.current=e.clientX;consumeClick.current=false}} onPointerUp={e=>{if(drag.current!==null && Math.abs(e.clientX-drag.current)>24){consumeClick.current=true;step(e.clientX<drag.current?1:-1)}drag.current=null}} onPointerCancel={()=>{drag.current=null}}>
      <div className="biz-ring" style={{transform:'translateZ(calc(-1 * var(--radius))) rotateY('+(-turn*90)+'deg)'}}>{models.map((m,i)=><button key={m.id} className="biz-swatch" aria-pressed={i===selected} tabIndex={i===selected?0:-1} style={{transform:'rotateY('+(i*90)+'deg) translateZ(var(--radius))'}} onClick={()=>{if(!consumeClick.current)choose(i);consumeClick.current=false}}><i data-finish={m.id}/>{m.title}</button>)}</div>
    </div><button aria-label="Next coffin" className="biz-arrow" onClick={()=>step(1)}>→</button>
  </div>
}
function Pricing() {
  const [tier,setTier]=useState<Package>('premium'), [model,setModel]=useState(2), [angle,setAngle]=useState(0), [opened,setOpened]=useState(false)
  const [addons,setAddons]=useState<string[]>([]), [reset,setReset]=useState(0)
  function chooseModel(i:number){setModel(i);setTier(models[i].tier);setAngle(0);setOpened(false)}
  function chooseTier(p:Package){setTier(p);setModel(models.findIndex(m=>m.id===tiers[p].coffin));setAngle(0);setOpened(false)}
  const chosen = models[model], plan=tiers[tier]
  return <article className="biz"><PageHead sup="Funeral services · Collection MMXXVI" title="The Coffin Atelier">Select a final resting place for the digitally departed.</PageHead>
    <div className="biz-showroom"><div className="biz-showcase">
      <div className="biz-caption"><span>Material inspection</span><span>0{model+1} / 04</span></div>
      <div className="biz-scene"><Suspense fallback={<p>Preparing the showroom…</p>}><Scene key={reset} kind="coffin" coffinId={chosen.id} rotation={angle} open={opened}/></Suspense></div>
      <div className="biz-model"><span className="biz-kicker">{chosen.alias}</span><h2>{chosen.title}</h2><p>{chosen.finish}</p></div>
      <div className="biz-controls"><button onClick={()=>setAngle(a=>a+Math.PI/2)}>Rotate 90°</button><button onClick={()=>setOpened(!opened)} aria-pressed={opened}>{opened?'Close lid':'Inspect interior'}</button><button onClick={()=>{setAngle(0);setOpened(false);setReset(r=>r+1)}}>Reset view</button></div>
      <Carousel selected={model} choose={chooseModel}/>
      <label className="biz-material">Browse materials<select value={model} onChange={e=>chooseModel(Number(e.target.value))}>{models.map((m,i)=><option key={m.id} value={i}>{m.title}</option>)}</select></label>
    </div><section className="biz-plan"><span className="biz-kicker">Fictional service tiers</span><div className="biz-tabs" role="group" aria-label="Funeral package">{(Object.keys(tiers) as Package[]).map(p=><button key={p} aria-pressed={p===tier} onClick={()=>chooseTier(p)}>{tiers[p].title}</button>)}</div><h2>{plan.title}</h2><div className="biz-price">{rupee(plan.price)}<small> / month</small></div><ul>{plan.features.map(f=><li key={f}>{f}</li>)}</ul>
    <details><summary>Optional memorial services</summary><div className="biz-extras">{extras.map(x=><label key={x.id}><input type="checkbox" checked={addons.includes(x.id)} onChange={e=>setAddons(e.target.checked?[...addons,x.id]:addons.filter(id=>id!==x.id))}/>{x.title}<b>{rupee(x.price)}</b></label>)}</div></details>
    <div className="biz-total"><span>Simulated first-month total</span><b>{rupee(plan.price+extras.filter(x=>addons.includes(x.id)).reduce((a,x)=>a+x.price,0))}</b></div>
    <a className="biz-cta" href={'#arrange?package='+tier+'&coffin='+chosen.id+'&addons='+addons.join(',')}>Choose Your Closure <span>→</span></a><small>All packages, subscriptions and transactions are fictional. No refunds after emotional closure.</small></section></div></article>
}
const colors=['#d4b473','#aa7f51','#8b7667','#7f5560','#839487','#a1a9b4']
function Legend({data}:{data:Datum[]}) {return <ul className="biz-legend">{data.map((d,i)=><li key={d.label}><i style={{background:colors[i%colors.length]}}/>{d.label}<b>{count(d.value)}</b></li>)}</ul>}
function Bars({data,unit=''}:{data:Datum[];unit?:string}){const max=Math.max(1,...data.map(d=>d.value));return <div className="biz-bars">{data.map((d,i)=><div key={d.label}><div><span>{d.label}</span><b>{count(d.value)}{unit}</b></div><i style={{width:d.value/max*100+'%',background:colors[i%colors.length]}}/></div>)}</div>}
function Donut({data}:{data:Datum[]}) {
  const total=data.reduce((s,d)=>s+d.value,0);let edge=0
  return <div className="biz-donutwrap"><div className="biz-donut" aria-hidden="true" style={{background:'conic-gradient('+data.map((d,i)=>{const start=edge;edge+=d.value/(total||1)*100;return colors[i%colors.length]+' '+start+'% '+edge+'%'}).join(',')+')'}}><span>{count(total)}</span></div><Legend data={data}/></div>
}
function LineChart({data,log=false,unit='funerals'}:{data:Datum[];log?:boolean;unit?:string}) {
  const id=useId().replace(/:/g,''),[active,setActive]=useState<number|null>(null)
  const selected=active===null?data.length-1:Math.min(active,data.length-1)
  const x=(i:number)=>6+i*88/Math.max(1,data.length-1)
  const val=(n:number)=>log?Math.log10(Math.max(1,n)):n
  const min=log?Math.floor(Math.min(...data.map(d=>val(d.value)))):0, max=Math.max(min+1,...data.map(d=>val(d.value)))
  const y=(i:number)=>80-(val(data[i].value)-min)/(max-min)*70
  const path=data.map((_,i)=>(i?'L':'M')+x(i)+' '+y(i)).join(' ')
  return <div className="biz-plot"><div className="biz-plotread" aria-live="polite">{data[selected].label} <b>{count(data[selected].value)} {unit}</b></div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id={id} x2="0" y2="1"><stop stopColor="#d0aa68" stopOpacity=".32"/><stop offset="1" stopColor="#d0aa68" stopOpacity=".01"/></linearGradient></defs>{[10,27.5,45,62.5,80].map(v=><line key={v} x1="0" x2="100" y1={v} y2={v} stroke="#625640" strokeOpacity=".43" vectorEffect="non-scaling-stroke"/>)}<path d={path+' L'+x(data.length-1)+' 80 L6 80 Z'} fill={'url(#'+id+')'}/><path d={path} fill="none" stroke="#d6b573" strokeWidth="2" vectorEffect="non-scaling-stroke"/></svg>
    <div className="biz-points">{data.map((d,i)=><button key={i} title={d.label+' · '+count(d.value)+' '+unit} aria-label={d.label+', '+count(d.value)+' '+unit} onFocus={()=>setActive(i)} onPointerEnter={()=>setActive(i)} onClick={()=>setActive(i)} style={{left:x(i)+'%',top:y(i)+'%'}}/>)}</div><div className="biz-axis"><span>{data[0].label}</span><span>{data.at(-1)?.label}</span></div>{log && <small>Logarithmic scale · Annual funerals</small>}</div>
}
function Metrics({items}:{items:[string,string][]}){return <dl className="biz-metrics">{items.map(([a,b])=><div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
function Chart({title,children}:{title:string;children:React.ReactNode}){return <section className="biz-chart"><h2>{title}</h2>{children}</section>}
function grouped(values:string[]){const map=new Map<string,number>();for(const v of values)map.set(v,(map.get(v)||0)+1);return [...map].map(([label,value])=>({label,value})).sort((a,b)=>b.value-a.value)}
function dateText(d:Date){return d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'2-digit'})}
function Analytics() {
  const [demo,setDemo]=useState(false),[period,setPeriod]=useState(0)
  const all=getFunerals().filter(f=>f.status==='completed' && Boolean(f.isDemo)===demo)
  const now=new Date(), cutoff=new Date(now);cutoff.setHours(0,0,0,0);cutoff.setDate(cutoff.getDate()-period+1)
  const filtered=all.filter(f=>!period||new Date(f.completedAt||f.createdAt)>=cutoff)
  const total=filtered.length, lifespan=filtered.reduce((s,f)=>s+f.normalizedAgeMinutes,0),ram=filtered.reduce((s,f)=>s+f.estimatedRamMB,0)
  const counts=filtered.reduce((s,f)=>{const m=getMemorial(f.id);return [s[0]+m.flowers,s[1]+m.candles,s[2]+m.respects,s[3]+m.resurrectionAttempts]},[0,0,0,0])
  const causes=grouped(filtered.map(f=>f.causeOfDeath)),packages=grouped(filtered.map(f=>tiers[f.packageId].title))
  const start=new Date(period?cutoff:Math.min(now.getTime(),...filtered.map(f=>new Date(f.completedAt||f.createdAt).getTime())));start.setHours(0,0,0,0)
  const end=new Date(now);end.setHours(24,0,0,0)
  const bins=Math.min(7,Math.max(1,Math.round((+end-+start)/86400000))),span=(+end-+start)/bins
  const trend=Array.from({length:bins},(_,i)=>({label:dateText(new Date(+start+i*span)),value:0}))
  for(const f of filtered){const idx=Math.min(bins-1,Math.max(0,Math.floor((+new Date(f.completedAt||f.createdAt)-+start)/span)));trend[idx].value++}
  const attachment=filtered.map(f=>Math.min(100,Math.round(9*Math.log2(1+f.normalizedAgeMinutes/1440))))
  const avg=attachment.reduce((s,n)=>s+n,0)/(total||1)
  const comparison=[{label:'Passing interest',value:attachment.filter(v=>v<30).length},{label:'Fondly remembered',value:attachment.filter(v=>v>=30&&v<60).length},{label:'Emotionally load-bearing',value:attachment.filter(v=>v>=60).length}]
  return <article className="biz"><PageHead sup="Department of Emotional Intelligence" title="Grief Analytics">A statistical account of your browser’s bereavement.</PageHead>
  <div className="biz-filter"><label>Record source<select value={demo?'demo':'local'} onChange={e=>setDemo(e.target.value==='demo')}><option value="local">Your local records</option><option value="demo">Fictional demonstration data</option></select></label><label>Reporting period<select value={period} onChange={e=>setPeriod(Number(e.target.value))}><option value="0">All time</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option></select></label></div>
  <div className="biz-sectionlabel">{demo?'Fictional demonstration data':'Your local records'} · {period?'Last '+period+' days':'All time'}</div>
  <Metrics items={[[ 'Tabs buried',count(total)],['Completed ceremonies',count(total)],['Average lifespan',total?count(lifespan/total/1440)+' d':'—'],['Estimated RAM',count(ram)+' MB']]}/>
  {total===0?<section className="biz-empty"><h2>{all.length?'No burials in this reporting period.':'Your browser has not yet experienced a documented tragedy.'}</h2><p>{all.length?'Select a longer reporting period to see the archive.':'Complete a funeral or explore the fictional demonstration records.'}</p><a className="biz-cta" href="#arrange">Arrange a Funeral →</a></section>:<>
  <div className="biz-chartgrid"><Chart title="Funerals over time"><LineChart data={trend}/></Chart><Chart title="Causes of death"><Bars data={causes}/></Chart><Chart title="Service distribution"><Donut data={packages}/></Chart><Chart title="Estimated RAM by memorial"><Bars data={[...filtered].sort((a,b)=>b.estimatedRamMB-a.estimatedRamMB).map(f=>({label:f.title+' · '+f.graveId,value:f.estimatedRamMB}))} unit=" MB"/></Chart></div>
  <h2 className="biz-sub">Memorial register</h2><Metrics items={[[ 'Flowers',count(counts[0])],['Candles',count(counts[1])],['Respects',count(counts[2])],['Resurrection attempts',count(counts[3])]]}/>
  <div className="biz-chartgrid"><Chart title="Emotional attachment"><span className="biz-kicker">Fictional heuristic · tab lifespan</span><Bars data={comparison}/></Chart><Chart title="Department findings"><p>The most common cause of death is <strong>{causes[0].label}</strong>, recorded in {causes[0].value} {causes[0].value===1?'case':'cases'}. The Department recommends opening another tab.</p><p>Attachment index <b>{count(avg)}/100</b> · Estimated procrastination <b>{count(lifespan/60*0.05)} hours</b> · Collective digital grief <b>{count(total+counts[0]+counts[1]+counts[2])} units</b> · Productivity improvement <b>0%</b>.</p><small>These fictional measures use tab lifespan and memorial counts for satire.</small></Chart></div></>}</article>
}
const projections:Datum[]=[{label:'2026',value:10000},{label:'2027',value:250000},{label:'2028',value:2500000},{label:'2029',value:25000000},{label:'2030',value:250000000}]
const amounts=[100000,1000000,10000000,100000000]
function Investor() {
  const [amount,setAmount]=useState(amounts[1]), [receipt,setReceipt]=useState<{amount:number;date:string}|null>(()=>{try{const r=JSON.parse(localStorage.getItem('tabituary:v1:investor')||'null');return r&&amounts.includes(r.amount)&&typeof r.date==='string'?r:null}catch{return null}})
  const [storageFailed,setStorageFailed]=useState(false)
  const simulator=useRef<HTMLSelectElement>(null)
  const [serial,setSerial]=useState(0)
  function confirm(){const r={amount,date:new Date().toISOString()};setReceipt(r);setSerial(s=>s+1);try{localStorage.setItem('tabituary:v1:investor',JSON.stringify(r))}catch{setStorageFailed(true)}}
  return <article className="biz biz-investor"><PageHead sup="The Boardroom of the Afterlife · Investor Relations" title="Invest in the inevitable.">Every browser tab will eventually die. We intend to monetize that certainty.</PageHead><button className="biz-cta" onClick={()=>{simulator.current?.focus();simulator.current?.scrollIntoView({block:'center'})}}>Become an Investor <span>↘</span></button>
    <div className="biz-sectionlabel">Fictional hackathon investor data</div><Metrics items={[[ 'Company valuation','$1.2B'],['Annual revenue','$0'],['Addressable tab deaths','14.7T'],['Resurrection failure rate','100%']]}/>
    <div className="biz-chartgrid"><Chart title="Projected annual funerals"><span className="biz-kicker">Invented projections · 2026–2030</span><LineChart log data={projections}/><details><summary>View projection table</summary><table><thead><tr><th>Year</th><th>Annual funerals</th></tr></thead><tbody>{projections.map(p=><tr key={p.label}><td>{p.label}</td><td>{count(p.value)}</td></tr>)}</tbody></table></details></Chart>
    <Chart title="The business model"><ol className="biz-lines"><li>Recurring subscriptions for individual mourners.</li><li>Premium coffin upgrades for distinguished tabs.</li><li>Flowers, plaques and digital memorial add-ons.</li><li>Enterprise packages for mass tab funerals.</li><li>Fictional afterlife infrastructure services.</li></ol><blockquote>“Every tab closure is a potential customer acquisition event.”</blockquote></Chart></div>
    <section className="biz-chart biz-landscape"><span className="biz-kicker">Competitive landscape</span><h2>The browser aftercare market</h2><div tabIndex={0} role="region" aria-label="Competitive comparison, horizontally scrollable"><table><thead><tr>{['Capability','Chrome','Safari','Firefox','Tabituary'].map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{[['Opens tabs','Yes','No'],['Closes tabs','Yes','Simulated'],['Conducts funerals','No','Yes'],['Provides emotional closure','Not offered','Allegedly'],['Monetizes digital grief','No','Entire business model']].map(([c,v,t])=><tr key={c}><th scope="row">{c}</th><td>{v}</td><td>{v}</td><td>{v}</td><td>{t}</td></tr>)}</tbody></table></div><small>Satirical comparison. Tabituary is independent of the browser companies listed.</small><p>Customers don’t need to develop new habits. They already close tabs every day. Unlike traditional startups, we do not require users to become more productive.</p></section>
    <section className="biz-simulator"><div><span className="biz-kicker">Fictional investment simulator</span><h2>Reserve your share of eternity.</h2><p>Select an imaginary investment. No money changes hands.</p></div><div><label>Simulated commitment<select ref={simulator} value={amount} onChange={e=>setAmount(Number(e.target.value))}>{amounts.map(n=><option key={n} value={n}>${count(n)}</option>)}</select></label><button className="biz-cta" onClick={confirm}>Confirm fictional investment →</button></div>{receipt && <div className="biz-receipt" role="status" key={serial}><span className="biz-seal" aria-hidden="true">T</span><div><span className="biz-kicker">Fictional investment acknowledged</span><h3>${count(receipt.amount)}</h3><p>Congratulations. You now own a completely imaginary percentage of the afterlife.</p>{storageFailed&&<small>This acknowledgement is available for this session only.</small>}</div></div>}</section></article>
}
export default function Business({page}:{page:string}) {if(page==='pricing')return <Pricing/>;if(page==='analytics')return <Analytics/>;return <Investor/>}
