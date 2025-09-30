import React from 'react'
const BUSINESS_FORM_URL="https://your-business-form.example"
const HUSTLER_FORM_URL="https://your-hustler-form.example"
const STRIPE_CHECKOUT_URL_500="https://buy.stripe.com/your-500-plan"
const STRIPE_CHECKOUT_URL_1000="https://buy.stripe.com/your-1000-plan"
export default function Landing({go,plan,setPlan,price}:{go:(r:any)=>void,plan:'500'|'1000',setPlan:(p:'500'|'1000')=>void,price:number}){
return (<main>
<section className="relative overflow-hidden"><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12),transparent_60%)]"/>
<div className="relative mx-auto max-w-6xl px-6 pt-16 pb-16"><div className="grid items-center gap-10 md:grid-cols-2">
<div><h1 className="text-4xl font-bold leading-tight md:text-5xl">Vetted Sales Talent. <span className="text-emerald-400">On Demand.</span></h1>
<p className="mt-4 max-w-xl text-neutral-300">Sales Edge connects your business with elite commission-only closers. Cheaper than hiring, faster than agencies. Hustlers earn on results, on the side.</p>
<div className="mt-8 flex flex-col gap-3 sm:flex-row">
<button onClick={()=>go('business_wizard')} className="rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400">I’m a Business – Get Closers</button>
<button onClick={()=>go('hustler_apply')} className="rounded-2xl border border-neutral-700 px-5 py-3 text-sm font-semibold text-white transition hover:border-neutral-600 hover:bg-neutral-900">I’m a Hustler – Apply</button>
</div><div className="mt-6 text-xs text-neutral-400">No long-term contracts • Cancel anytime</div></div>
<div className="rounded-3xl border border-neutral-800 bg-neutral-900/50 p-6 backdrop-blur">
<div className="flex items-center justify-between"><span className="text-sm text-neutral-400">Current Plan</span>
<div className="flex items-center gap-2 text-xs">
<button onClick={()=>setPlan('500')} className={`rounded-full px-3 py-1 ${plan==='500'?'bg-neutral-800 text-white':'text-neutral-400 hover:text-white'}`}>$500 Founder</button>
<button onClick={()=>setPlan('1000')} className={`rounded-full px-3 py-1 ${plan==='1000'?'bg-emerald-500 text-white':'text-neutral-400 hover:text-white'}`}>$1,000 Standard</button></div></div>
<div className="mt-4 rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-800 p-5"><div className="text-sm text-neutral-400">Monthly subscription</div>
<div className="mt-1 text-4xl font-bold">${price}<span className="text-base font-medium text-neutral-400">/mo</span></div>
<ul className="mt-4 space-y-2 text-sm text-neutral-300"><li>• Access to vetted closers</li><li>• Matching by industry & ICP</li><li>• Reps paid only on results</li><li>• Cancel anytime</li></ul>
<div className="mt-6 flex gap-3">
<a href={plan==='1000'?STRIPE_CHECKOUT_URL_1000:STRIPE_CHECKOUT_URL_500} target="_blank" rel="noreferrer" className="flex-1 rounded-xl bg-emerald-500 px-4 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400">Start Subscription</a>
<button onClick={()=>go('business_wizard')} className="rounded-xl border border-neutral-700 px-4 py-3 text-center text-sm font-semibold text-white transition hover:border-neutral-600 hover:bg-neutral-900">Learn More</button>
</div></div><p className="mt-3 text-xs text-neutral-500">* Reps are paid commissions directly by you on closed deals.</p></div></div></section>
<section className="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-2 gap-10"><div><h2 className="text-3xl font-semibold">For Businesses</h2>
<p className="mt-3 text-neutral-300">Hire outcomes, not headcount. For $1,000/mo you access a curated bench of closers. Suggested commissions are displayed as you onboard.</p>
<ul className="mt-5 text-neutral-200 space-y-2 text-sm"><li>• SaaS & Insurance verticals to start</li><li>• ROI snapshot: deals closed vs. subscription</li><li>• Replace underperformers anytime</li></ul>
<div className="mt-6"><button onClick={()=>go('business_wizard')} className="rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400">Start Onboarding</button></div></div>
<div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-6"><h3 className="text-lg font-semibold">ROI Snapshot</h3>
<ul className="mt-3 text-sm text-neutral-300 space-y-1"><li>• Avg deal value: $2,500</li><li>• Commission to rep: 20% ($500)</li><li>• Close 2 deals/month → $5,000 revenue</li></ul>
<div className="mt-4 rounded-xl bg-neutral-800 p-4 text-neutral-100">Subscription: ${price}/mo → Net ROI vs hiring cost remains strong.</div></div></section>
<section className="mx-auto max-w-6xl px-6 pb-16 grid md:grid-cols-2 gap-10"><div className="order-2 md:order-1"><h2 className="text-3xl font-semibold">For Hustlers</h2>
<p className="mt-3 text-neutral-300">Keep your day job. Stack commissions on the side. Level up as you win.</p>
<ul className="mt-5 text-neutral-200 space-y-2 text-sm"><li>• L1→L3 levels unlock premium gigs</li><li>• Leaderboard + $10K launch challenge</li><li>• Commission guidance visible per gig</li></ul>
<div className="mt-6"><button onClick={()=>go('hustler_apply')} className="rounded-2xl bg-neutral-800 px-5 py-3 text-sm font-semibold text-white border border-neutral-700 hover:bg-neutral-900">Apply Now</button></div></div>
<div className="order-1 rounded-3xl border border-neutral-800 bg-neutral-900 p-6 md:order-2"><h3 className="text-lg font-semibold">Live Leaderboard (Demo)</h3>
<ul className="mt-4 divide-y divide-neutral-800">{[{name:'Ava R.',deals:5,earnings:2350},{name:'Liam C.',deals:3,earnings:1500},{name:'Noah M.',deals:2,earnings:900}].map((p,i)=>(
<li key={i} className="flex items-center justify-between py-3 text-sm"><div><div className="font-medium">{p.name}</div><div className="text-neutral-400">{p.deals} deals</div></div><div className="rounded-lg bg-neutral-800 px-3 py-1 font-semibold">${p.earnings}</div></li>))}</ul>
<p className="mt-3 text-xs text-neutral-500">* Demo data. Wire to Airtable “Payouts” later.</p></div></section>
<section className="mx-auto max-w-6xl px-6 pb-20" id="pricing"><div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-8">
<div className="flex flex-col md:flex-row md:items-center justify-between gap-6"><div><h3 className="text-2xl font-semibold">Transparent Pricing</h3>
<p className="mt-2 max-w-xl text-neutral-300">Founder tier limited to 5 slots. Reps are paid directly by you on closed deals.</p></div>
<div className="flex items-center gap-2 rounded-full border border-neutral-700 p-1 text-xs">
<button onClick={()=>setPlan('500')} className={`rounded-full px-3 py-1 ${plan==='500'?'bg-neutral-800':'text-neutral-300 hover:text-white'}`}>$500 Founder</button>
<button onClick={()=>setPlan('1000')} className={`rounded-full px-3 py-1 ${plan==='1000'?'bg-emerald-500':'text-neutral-300 hover:text-white'}`}>$1,000 Standard</button></div></div>
<div className="mt-8 grid md:grid-cols-2 gap-6">
<PlanCard title="$500/mo Founder" subtitle="Only 5 spots, locks for 12 months" bullets={["Access to vetted closers","1:1 ICP calibration","Basic tracking workspace","Cancel anytime"]} ctaLabel="Start at $500/mo" ctaHref={STRIPE_CHECKOUT_URL_500}/>
<PlanCard highlight title="$1,000/mo Standard" subtitle="Priority matching + faster ramp" bullets={["Priority access to top performers","Pipeline reviews","Performance insights","Cancel anytime"]} ctaLabel="Start at $1,000/mo" ctaHref={STRIPE_CHECKOUT_URL_1000}/>
</div></div></section>
<section className="mx-auto max-w-6xl px-6 pb-24" id="faq"><h2 className="text-3xl font-semibold">FAQ</h2>
<div className="mt-6 grid gap-4 md:grid-cols-2"><FAQ q="How do commissions work?" a="Businesses pay reps directly on closed deals. Sales Edge subscription covers access, vetting, and support."/>
<FAQ q="What commission should we offer?" a="During onboarding we suggest a range based on industry and deal size. Typical: SaaS SMB 15–25% of first invoice; SaaS enterprise 8–12% of year one; Insurance $200–$500 per policy or 10–15% of annual premium."/>
<FAQ q="Can hustlers do this part-time?" a="Yes. Most treat it as a side hustle. Performance unlocks more/ better gigs."/>
<FAQ q="Is there a long-term contract?" a="Month-to-month during launch. Cancel anytime before next billing."/>
</div></section></main>)}
function PlanCard({title,subtitle,bullets,ctaLabel,ctaHref,highlight=false}:{title:string;subtitle:string;bullets:string[];ctaLabel:string;ctaHref:string;highlight?:boolean}){
return (<div className={`rounded-3xl border p-6 ${highlight?'border-emerald-600 bg-neutral-900/70':'border-neutral-800 bg-neutral-900'}`}>
<h4 className="text-xl font-semibold">{title}</h4><p className="mt-1 text-sm text-neutral-300">{subtitle}</p>
<ul className="mt-5 space-y-2 text-sm text-neutral-200">{bullets.map((b,i)=>(<li key={i} className="flex items-start gap-3"><span className={`mt-1 inline-block h-2 w-2 rounded-full ${highlight?'bg-emerald-500':'bg-neutral-500'}`}/>{b}</li>))}</ul>
<div className="mt-6"><a href={ctaHref} target="_blank" rel="noreferrer" className={`inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold transition ${highlight?'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-400':'border border-neutral-700 text-white hover:border-neutral-600 hover:bg-neutral-900'}`}>{ctaLabel}</a></div></div>)}
function FAQ({q,a}:{q:string;a:string}){const [open,setOpen]=React.useState(false);return (<div className="rounded-2xl border border-neutral-800 bg-neutral-900">
<button className="flex w-full items-center justify-between p-5 text-left" onClick={()=>setOpen(!open)}><span className="font-medium text-neutral-100">{q}</span><span className="text-neutral-400">{open?'–':'+'}</span></button>
{open&&<div className="px-5 pb-5 text-sm text-neutral-300">{a}</div>}</div>)}
