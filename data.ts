export type PackageId = 'economy'|'premium'|'enterprise'
export type CoffinId = 'cardboard'|'wood'|'gold'|'carbon-fibre'
export type AgeUnit = 'minutes'|'hours'|'days'|'years'
export type FuneralStatus = 'draft'|'details entered'|'package selected'|'coffin selected'|'ready for ceremony'|'ceremony running'|'ceremony paused'|'completed'|'cancelled'
export type Funeral = {
 id:string; graveId:string; title:string; url:string; ageValue:number; ageUnit:AgeUnit; normalizedAgeMinutes:number;
 causeOfDeath:string; estimatedRamMB:number; lastWords:string; packageId:PackageId; coffinId:CoffinId; addOns:string[];
 eulogy:string; createdAt:string; completedAt?:string; status:FuneralStatus; isDemo:boolean; graveIndex?:number;
 destination:'cemetery'|'heaven'|'hell'; tone:string; elapsed:number; batchTitles?:string[]
}
export type Memorial = {funeralId:string; flowers:number; candles:number; respects:number; resurrectionAttempts:number; lastVisitedAt:string; anniversaryInteractions:number}
export const packageNames = {economy:'Economy',premium:'Premium Gold',enterprise:'Enterprise'}
export const prices = {economy:0,premium:499,enterprise:4999}
export const addOns:Record<string,[string,number]>={platinum:['Platinum finish',999],plaque:['RAM memorial plaque',149],flowers:['Digital flowers',99],narration:['Premium narration',199],storage:['Afterlife storage',299],priority:['Priority resurrection rejection',49]}
export const coffins:Record<CoffinId,string>={cardboard:'Cardboard',wood:'Polished wood',gold:'Antique gold','carbon-fibre':'Carbon fibre'}
export const allowed:Record<PackageId,CoffinId[]>={economy:['cardboard'],premium:['wood','gold'],enterprise:['cardboard','wood','gold','carbon-fibre']}
export const causes=['RAM shortage','Accidental Cmd + W','Academic procrastination','Browser crash','Lost interest','Unexpected system shutdown']
export const presets=['Learn Python in 10 Hours','How to Become a Millionaire Before 25','Stack Overflow — Please Help','Final Assignment FINAL v7','YouTube — Study With Me','GitHub — Untitled Project','Amazon — Things I Cannot Afford','Wikipedia — Why Am I Here?']
const factors={minutes:1,hours:60,days:1440,years:525600}
const iso=()=>new Date().toISOString()
const memory=new Map<string,string>()
export let storageUnavailable=false
function read(key:string):unknown {
 const name='tabituary:v1:'+key
 let value:string|null|undefined
 try{value=storageUnavailable?memory.get(name):localStorage.getItem(name)}catch{storageUnavailable=true;value=memory.get(name)}
 try{return value?JSON.parse(value):null}catch{return null}
}
function write(key:string,value:unknown){
 const name='tabituary:v1:'+key, json=JSON.stringify(value)
 memory.set(name,json)
 try{if(!storageUnavailable)localStorage.setItem(name,json)}catch{storageUnavailable=true}
}
export function newDraft():Funeral{
 const id=globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)
 return {id,graveId:'TB-'+id.toUpperCase(),title:'',url:'',ageValue:1,ageUnit:'days',normalizedAgeMinutes:1440,causeOfDeath:causes[1],estimatedRamMB:247,lastWords:'',packageId:'economy',coffinId:'cardboard',addOns:[],eulogy:'',createdAt:iso(),status:'draft',isDemo:false,destination:'cemetery',tone:'Emotional',elapsed:0}
}
export function elegy(f:Funeral){
 const lead:Record<string,string>={Emotional:'We gather to remember',Corporate:'The board acknowledges the service of',Developer:'The final process has exited for','Shakespearean-inspired':'Here lies, in still and silent cache,',Overdramatic:'Let every server fall silent for'}
 const ending=['May its cache be forever preserved.','May its bookmarks lead it home.','May its memory outlast its session.'][Array.from(f.title).reduce((n,c)=>n+c.charCodeAt(0),0)%3]
 return (lead[f.tone]||lead.Emotional)+' '+f.title+'. For '+f.ageValue+' '+f.ageUnit+', it held its place in the browser, asking only for '+f.estimatedRamMB+' MB of RAM. Its cause of departure was '+f.causeOfDeath.toLowerCase()+'. '+(f.lastWords?'Its last words were “'+f.lastWords+'.” ':'Its final silence spoke volumes. ')+ending
}
function demos():Funeral[]{
 return [presets[0],'Google Search — How to Stop Procrastinating','Untitled Google Doc'].map((title,i)=>{
 const date=new Date(Date.now()-(i+2)*86400000).toISOString()
 const f:Funeral={...newDraft(),title,id:'demo-'+i,graveId:'TB-D00'+(i+1),isDemo:true,ageValue:[183,14,9][i],normalizedAgeMinutes:[183,14,9][i]*1440,estimatedRamMB:[247,168,72][i],causeOfDeath:causes[[2,4,3][i]],lastWords:['I thought you would come back.','Tomorrow, certainly.','Untitled, always.'][i],coffinId:(['gold','wood','cardboard'] as CoffinId[])[i],packageId:i===2?'economy':'premium',graveIndex:i,createdAt:date,completedAt:date,status:'completed'}
 f.eulogy=elegy(f); return f
 })
}
const states:FuneralStatus[]=['draft','details entered','package selected','coffin selected','ready for ceremony','ceremony running','ceremony paused','completed','cancelled']
function isFuneral(value:unknown):value is Funeral {
 if(!value||typeof value!=='object')return false
 const f=value as Funeral
 return typeof f.id==='string'&&typeof f.title==='string'&&typeof f.graveId==='string'&&typeof f.causeOfDeath==='string'&&typeof f.lastWords==='string'&&typeof f.eulogy==='string'&&Object.prototype.hasOwnProperty.call(factors,f.ageUnit)&&Object.prototype.hasOwnProperty.call(coffins,f.coffinId)&&Object.prototype.hasOwnProperty.call(prices,f.packageId)&&Array.isArray(f.addOns)&&states.includes(f.status)&&Number.isFinite(f.ageValue)&&Number.isFinite(f.estimatedRamMB)&&(!f.completedAt||Number.isFinite(Date.parse(f.completedAt)))
}
export function getFunerals():Funeral[]{
 const data=read('funerals')
 if(Array.isArray(data))return data.filter(isFuneral)
 const records=demos();write('funerals',records);return records
}
export function saveDraft(f:Funeral){
 const records=getFunerals(), i=records.findIndex(row=>row.id===f.id)
 if(records[i]?.status==='completed')return
 const next={...f,normalizedAgeMinutes:f.ageValue*factors[f.ageUnit]}
 if(i<0)records.push(next);else records[i]=next
 write('funerals',records)
}
export function complete(id:string):Funeral|undefined{
 const records=getFunerals(), f=records.find(row=>row.id===id)
 if(!f||f.status==='completed')return f
 if(!['ready for ceremony','ceremony running','ceremony paused'].includes(f.status))return
 let index=Math.max(-1,...records.map(row=>row.graveIndex??-1))+1
 const date=iso();Object.assign(f,{status:'completed',completedAt:date,graveIndex:index++,elapsed:30})
 for(const [i,title] of (f.batchTitles||[]).entries()){
 const child={...f,id:f.id+'-'+(i+1),graveId:f.graveId+'-'+(i+1),title,batchTitles:undefined,graveIndex:index++};child.eulogy=elegy(child);records.push(child)
 }
 write('funerals',records);return f
}
type Tab={id:string;title:string;simulatedAge:number;simulatedRamMB:number;status:'active'|'closed';funeralId?:string}
export function getTabs():Tab[]{
 const data=read('simulated-tabs')
 if(Array.isArray(data)&&data.every(t=>t&&typeof t.title==='string'&&typeof t.id==='string'&&['active','closed'].includes(t.status)))return data
 const tabs:Tab[]=presets.map((title,i)=>({id:'sample-'+i,title,simulatedAge:[183,41,7,23,8,72,93,1][i],simulatedRamMB:[247,126,186,94,524,276,305,128][i],status:'active'}));write('simulated-tabs',tabs);return tabs
}
export function closeTab(id:string,funeralId:string){write('simulated-tabs',getTabs().map(t=>t.id===id?{...t,status:'closed',funeralId}:t))}
function memorials():Record<string,Memorial>{const raw=read('memorials');return raw&&typeof raw==='object'&&!Array.isArray(raw)?raw as Record<string,Memorial>:{}}
export function getMemorial(id:string):Memorial{
 const record=memorials()[id];const value:Memorial={funeralId:id,flowers:0,candles:0,respects:0,resurrectionAttempts:0,lastVisitedAt:'',anniversaryInteractions:0}
 for(const field of ['flowers','candles','respects','resurrectionAttempts','anniversaryInteractions'] as const)if(Number.isSafeInteger(record?.[field])&&record[field]>=0)value[field]=record[field]
 if(typeof record?.lastVisitedAt==='string')value.lastVisitedAt=record.lastVisitedAt
 return value
}
export function visit(id:string,field?:'flowers'|'candles'|'respects'|'resurrectionAttempts'|'anniversaryInteractions'){
 const all=memorials(),value=getMemorial(id);if(field)value[field]++;value.lastVisitedAt=iso();all[id]=value;write('memorials',all);return value
}
