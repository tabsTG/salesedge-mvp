import React,{useState} from 'react'
export default function HustlerApply({onDone}:{onDone:()=>void}){
 const [name,setName]=useState('');const [email,setEmail]=useState('');const [linkedin,setLinkedin]=useState('');const [video,setVideo]=useState('');const [industries,setIndustries]=useState<string[]>([])
 const toggle=(i:string)=>setIndustries(p=>p.includes(i)?p.filter(x=>x!==i):[...p,i])
 const submit=()=>{ console.log('HUSTLER_APPLY',{name,email,linkedin,video,industries}); alert('Thanks! We’ll review your application and contact you for a short roleplay.'); onDone() }
 return (<div className="mx-auto max-w-3xl px-6 py-10"><h2 className="text-3xl font-semibold">Apply as a Hustler</h2>
 <p className="mt-2 text-neutral-300">Commission-only side hustle. Flexible, performance-based, real upside.</p>
 <div className="mt-6 rounded-2xl border border-neutral-800 bg-neutral-900 p-6 space-y-4">
  <div><label className="text-sm text-neutral-300">Full Name</label><input value={name} onChange={e=>setName(e.target.value)} className="mt-2 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-2 text-sm"/></div>
  <div><label className="text-sm text-neutral-300">Email</label><input value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-2 text-sm"/></div>
  <div><label className="text-sm text-neutral-300">LinkedIn URL</label><input value={linkedin} onChange={e=>setLinkedin(e.target.value)} className="mt-2 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-2 text-sm"/></div>
  <div><label className="text-sm text-neutral-300">Pitch Video (Loom/YouTube)</label><input value={video} onChange={e=>setVideo(e.target.value)} placeholder="https://loom.com/share/..." className="mt-2 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-2 text-sm"/></div>
  <div><label className="text-sm text-neutral-300">Industries</label><div className="mt-2 flex gap-3">
   {['SaaS','Insurance'].map(i=>(<button key={i} onClick={()=>toggle(i)} className={`rounded-xl border px-4 py-2 text-sm ${industries.includes(i)?'border-emerald-500 bg-neutral-800':'border-neutral-700 hover:border-neutral-600'}`}>{i}</button>))}
  </div></div>
  <div className="flex justify-end pt-2"><button onClick={submit} className="rounded-xl bg-neutral-800 px-4 py-2 text-sm font-semibold hover:bg-neutral-900 border border-neutral-700">Submit Application</button></div>
 </div></div>)}
