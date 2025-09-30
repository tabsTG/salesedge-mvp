import React from 'react'
export default function Leaderboard(){
 const data=[{name:'Ava R.',wins:5,earnings:2350},{name:'Liam C.',wins:3,earnings:1500},{name:'Noah M.',wins:2,earnings:900},{name:'Maya L.',wins:2,earnings:840}]
 return (<div className="mx-auto max-w-4xl px-6 py-10"><h2 className="text-3xl font-semibold">Sales Edge Leaderboard</h2>
 <p className="mt-1 text-neutral-300">Top performers this month (demo). Wire to Airtable “Payouts” to go live.</p>
 <div className="mt-6 rounded-2xl border border-neutral-800 bg-neutral-900 overflow-hidden">
 <table className="w-full text-sm"><thead className="bg-neutral-900 text-neutral-400"><tr><th className="text-left p-3">#</th><th className="text-left p-3">Rep</th><th className="text-left p-3">Wins</th><th className="text-left p-3">Earnings</th></tr></thead>
 <tbody>{data.map((r,i)=>(<tr key={i} className="border-t border-neutral-800"><td className="p-3">{i+1}</td><td className="p-3">{r.name}</td><td className="p-3">{r.wins}</td><td className="p-3">${r.earnings}</td></tr>))}</tbody></table></div>
 <p className="mt-3 text-xs text-neutral-500">* $10,000 launch challenge: 1st $7,500 • 2nd $1,500 • 3rd $1,000.</p></div>)}
