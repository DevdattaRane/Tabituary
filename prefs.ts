export type Preferences = { soundEnabled:boolean; narrationEnabled:boolean; reducedMotion:boolean; qualityMode:'auto'|'high'|'balanced'|'low'; openingSequenceSeen:boolean }
const key='tabituary:v1:preferences'
export function preferences(): Preferences {
  let saved:Partial<Preferences>={}
  try {saved=JSON.parse(localStorage.getItem(key)||'{}')||{}} catch {}
  return {soundEnabled:false,narrationEnabled:false,reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches,qualityMode:'auto',openingSequenceSeen:false,...saved}
}
export function savePreferences(value:Preferences){try{localStorage.setItem(key,JSON.stringify(value))}catch{} window.dispatchEvent(new Event('tabituary-preferences'))}
