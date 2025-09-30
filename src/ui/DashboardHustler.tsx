import React from 'react'
export default function DashboardHustler(){
 const gigs=[{title:'SaaS CRM for SMB',payout:'15–25% first invoice',note:'Target: local service businesses'},{title:'Insurance – Auto policies',payout:'$200–$500 per policy',note:'Quebec drivers, good record'}]
 const my=[{lead:'Cafe Milano',gig:'SaaS CRM',stage:'verified',value:2500},{lead:'Gym Nova',gig:'Insurance',stage:'submitted',value:1800},{lead:'Dental Pro',gig:'SaaS CRM',stage:'won',value:3200}]
 const earnings=my.filter(m=>m.stage==='won').reduce((a,b)=>a+b.value,0)*0.2
 return (<div className="mx-auto max-w-6xl px-6 py-10"><h2 className="text-3xl font-semibold">Hustler Dashboard</h2>
 <p className="mt-1 text-neutral-300">Pick gigs, submit leads, track wins and commissions.</p>
 <div className="mt-6 grid md:grid-cols-3 gap-6">
  <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"><div className="text-sm text-neutral-400">Level</div><div className="mt-1 text-3xl font-semibold">L2</div><div className="text-xs text-neutral-400 mt-1">Win 2 more deals to reach L3</div></div>
  <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"><div className="text-sm text-neutral-400">This Month Earnings (est.)</div><div className="mt-1 text-3xl font-semibold">${earnings.toFixed(0)}</div></div>
  <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"><div className="text-sm text-neutral-400">Wins</div><div className="mt-1 text-3xl font-semibold">{my.filter(m=>m.stage==='won').length}</div></div>
 </div>
 <div className="mt-8 grid md:grid-cols-2 gap-6">
  <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"><h3 className="text-lg font-semibold">Available Gigs</h3>
   <ul className="mt-3 divide-y divide-neutral-800">{gigs.map((g,i)=>(<li key={i} className="py-3 flex items-center justify-between">
    <div><div className="font-medium">{g.title}</div><div className="text-xs text-neutral-400">{g.note}</div><div className="text-xs text-emerald-400">{g.payout}</div></div>
    <button className="text-sm rounded-lg border border-neutral-700 px-3 py-1 hover:bg-neutral-900">Request Intro</button></li>))}</ul></div>
  <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"><h3 className="text-lg font-semibold">My Submissions</h3>
   <table className="w-full text-sm"><thead className="text-neutral-400"><tr><th className="text-left p-2">Lead</th><th className="text-left p-2">Gig</th><th className="text-left p-2">Value</th><th className="text-left p-2">Stage</th></tr></thead>
   <tbody>{my.map((m,i)=>(<tr key={i} className="border-t border-neutral-800"><td className="p-2">{m.lead}</td><td className="p-2">{m.gig}</td><td className="p-2">${m.value}</td><td className="p-2 capitalize">{m.stage}</td></tr>))}</tbody></table>
   <p className="mt-2 text-xs text-neutral-500">* Demo data. Wire to Airtable “Submissions” later.</p></div></div></div>)}
