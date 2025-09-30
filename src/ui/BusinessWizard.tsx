import React,{useMemo,useState} from 'react'
const INDUSTRIES=['SaaS','Insurance'] as const
type Industry=typeof INDUSTRIES[number]
export default function BusinessWizard({onDone}:{onDone:()=>void}){
 const [step,setStep]=useState(1)
 const [industry,setIndustry]=useState<Industry>('SaaS')
 const [deal,setDeal]=useState<number>(2500)
 const [icp,setIcp]=useState('SMB owners in Montreal; 5–50 employees; POS/Payments')
 const [notes,setNotes]=useState('We need 5 demos/week; target restaurants & cafés.')
 const [email,setEmail]=useState('')
 const commissionHint=useMemo(()=>{
   if(industry==='SaaS'){ if(deal<5000) return 'Suggested: 15–25% of first invoice'; if(deal>=10000) return 'Suggested: 8–12% of year-one contract value'; return 'Suggested: 12–18% of first invoice' }
   if(deal>=1000) return 'Suggested: $200–$500 per policy or 10–15% annual premium'; return 'Suggested: 10–15% of annual premium';
 },[industry,deal])
 const next=()=>setStep(s=>Math.min(4,s+1)); const prev=()=>setStep(s=>Math.max(1,s-1))
 const submit=()=>{ console.log('BUSINESS_SUBMIT',{industry,deal,icp,notes,email}); alert('Thanks! We received your onboarding. Next: complete payment to activate your spot.'); onDone() }
 return (<div className="mx-auto max-w-3xl px-6 py-10">
  <h2 className="text-3xl font-semibold">Business Onboarding</h2>
  <p className="mt-2 text-neutral-300">Tell us about your offer. We’ll suggest commission ranges and match you with reps.</p>
  <div className="mt-6 rounded-2xl border border-neutral-800 bg-neutral-900 p-6"><div className="text-sm text-neutral-400">Step {step} of 4</div>
  {step===1&&(<div className="mt-4 space-y-4">
    <div><label className="text-sm text-neutral-300">Industry</label><div className="mt-2 flex gap-3">
      {INDUSTRIES.map(i=>(<button key={i} onClick={()=>setIndustry(i)} className={`rounded-xl border px-4 py-2 text-sm ${industry===i?'border-emerald-500 bg-neutral-800':'border-neutral-700 hover:border-neutral-600'}`}>{i}</button>))}</div></div>
    <div><label className="text-sm text-neutral-300">Average Deal Size (USD)</label>
      <input type="number" value={deal} onChange={e=>setDeal(parseInt(e.target.value||'0'))} className="mt-2 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-2 text-sm"/>
      <div className="mt-2 text-xs text-neutral-400">{commissionHint}</div></div></div>)}
  {step===2&&(<div className="mt-4 space-y-4">
    <div><label className="text-sm text-neutral-300">Ideal Customer Profile (ICP)</label>
      <textarea value={icp} onChange={e=>setIcp(e.target.value)} className="mt-2 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-2 text-sm" rows={4}/></div>
    <div><label className="text-sm text-neutral-300">Notes / Targets</label>
      <textarea value={notes} onChange={e=>setNotes(e.target.value)} className="mt-2 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-2 text-sm" rows={4}/></div></div>)}
  {step===3&&(<div className="mt-4 space-y-4">
    <div><label className="text-sm text-neutral-300">Notification Email</label>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com" className="mt-2 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-2 text-sm"/>
      <div className="mt-2 text-xs text-neutral-400">We’ll confirm your onboarding and send matching updates.</div></div>
    <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4"><div className="text-sm text-neutral-300">Next step: Payment</div>
      <p className="mt-1 text-xs text-neutral-400">On submit, return to the homepage to choose Founder ($500) or Standard ($1,000) via Stripe.</p></div></div>)}
  {step===4&&(<div className="mt-4 space-y-4"><div className="text-neutral-200 text-sm">Review:</div>
    <ul className="text-sm text-neutral-300 space-y-1"><li>Industry: <span className="text-neutral-100">{industry}</span></li>
    <li>Deal Size: <span className="text-neutral-100">${deal}</span></li>
    <li>Commission: <span className="text-neutral-100">{commissionHint}</span></li>
    <li>ICP: <span className="text-neutral-100">{icp}</span></li>
    <li>Email: <span className="text-neutral-100">{email}</span></li></ul></div>)}
  <div className="mt-6 flex justify-between"><button onClick={()=> (step>1?prev():onDone())} className="rounded-xl border border-neutral-700 px-4 py-2 text-sm hover:border-neutral-600">Back</button>
    {step<4?(<button onClick={next} className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-400">Continue</button>):
    (<button onClick={submit} className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-400">Submit & Pay</button>)}</div></div></div>)}
