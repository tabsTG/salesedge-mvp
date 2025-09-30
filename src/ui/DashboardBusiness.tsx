import React from 'react'
export default function DashboardBusiness(){
 const matched=[{name:'Ava R.',level:'L3',wins:7,rating:4.8},{name:'Liam C.',level:'L2',wins:3,rating:4.6}]
 const submissions=[{lead:'Cafe Milano',stage:'verified',rep:'Ava R.',value:2500},{lead:'Gym Nova',stage:'submitted',rep:'Liam C.',value:1800},{lead:'Dental Pro',stage:'won',rep:'Ava R.',value:3200}]
 const roi={subscription:1000,revenue:submissions.filter(s=>s.stage==='won').reduce((a,b)=>a+b.value,0)}
 return (<div className="mx-auto max-w-6xl px-6 py-10"><h2 className="text-3xl font-semibold">Business Dashboard</h2>
 <p className="mt-1 text-neutral-300">Your matched reps, pipeline, and ROI snapshot.</p>
 <div className="mt-6 grid md:grid-cols-3 gap-6">
  <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"><div className="text-sm text-neutral-400">This Month Revenue (won)</div><div className="mt-1 text-3xl font-semibold">${roi.revenue}</div></div>
  <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"><div className="text-sm text-neutral-400">Subscription</div><div className="mt-1 text-3xl font-semibold">${roi.subscription}</div></div>
  <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"><div className="text-sm text-neutral-400">ROI Multiple</div><div className="mt-1 text-3xl font-semibold">{(roi.revenue/roi.subscription||0).toFixed(1)}x</div></div>
 </div>
 <div className="mt-8 grid md:grid-cols-2 gap-6">
  <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"><h3 className="text-lg font-semibold">Matched Reps</h3>
   <ul className="mt-3 divide-y divide-neutral-800">{matched.map((m,i)=>(<li key={i} className="py-3 flex items-center justify-between">
     <div><div className="font-medium">{m.name}</div><div className="text-xs text-neutral-400">{m.level} • {m.wins} wins • {m.rating}★</div></div>
     <button className="text-sm rounded-lg border border-neutral-700 px-3 py-1 hover:bg-neutral-900">Request Intro</button></li>))}</ul></div>
  <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"><h3 className="text-lg font-semibold">Pipeline</h3>
   <table className="w-full text-sm"><thead className="text-neutral-400"><tr><th className="text-left p-2">Lead</th><th className="text-left p-2">Rep</th><th className="text-left p-2">Value</th><th className="text-left p-2">Stage</th></tr></thead>
   <tbody>{submissions.map((s,i)=>(<tr key={i} className="border-t border-neutral-800"><td className="p-2">{s.lead}</td><td className="p-2">{s.rep}</td><td className="p-2">${s.value}</td><td className="p-2 capitalize">{s.stage}</td></tr>))}</tbody></table>
   <p className="mt-2 text-xs text-neutral-500">* Demo data. Wire to Airtable “Submissions”.</p></div></div></div>)}
