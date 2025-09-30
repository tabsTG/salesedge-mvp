import React,{useMemo,useState} from 'react'
import Landing from './Landing'
import BusinessWizard from './BusinessWizard'
import HustlerApply from './HustlerApply'
import DashboardBusiness from './DashboardBusiness'
import DashboardHustler from './DashboardHustler'
import Leaderboard from './Leaderboard'
type Route='landing'|'business_wizard'|'hustler_apply'|'db_business'|'db_hustler'|'leaderboard'
export default function App(){
  const [route,setRoute]=useState<Route>('landing')
  const [plan,setPlan]=useState<'500'|'1000'>('1000')
  const price=useMemo(()=>plan==='1000'?1000:500,[plan])
  const go=(r:Route)=>()=>setRoute(r)
  return (<div className="min-h-screen bg-neutral-950 text-white">
    <header className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
      <div className="text-xl font-semibold tracking-tight">Sales Edge</div>
      <nav className="hidden md:flex gap-6 text-sm text-neutral-300">
        <button onClick={go('landing')} className="hover:text-white">Home</button>
        <button onClick={go('leaderboard')} className="hover:text-white">Leaderboard</button>
        <button onClick={go('business_wizard')} className="hover:text-white">For Businesses</button>
        <button onClick={go('hustler_apply')} className="hover:text-white">For Hustlers</button>
        <button onClick={go('db_business')} className="hover:text-white">Biz Dashboard</button>
        <button onClick={go('db_hustler')} className="hover:text-white">Hustler Dashboard</button>
      </nav>
    </header>
    {route==='landing'&&<Landing go={setRoute} plan={plan} setPlan={setPlan} price={price}/>}
    {route==='business_wizard'&&<BusinessWizard onDone={go('landing')}/>}
    {route==='hustler_apply'&&<HustlerApply onDone={go('landing')}/>}
    {route==='db_business'&&<DashboardBusiness/>}
    {route==='db_hustler'&&<DashboardHustler/>}
    {route==='leaderboard'&&<Leaderboard/>}
    <footer className="border-t border-neutral-900 bg-neutral-950 py-10 mt-16">
      <div className="mx-auto max-w-6xl px-6 text-sm text-neutral-400 flex items-center justify-between">
        <div>© {new Date().getFullYear()} Sales Edge. Built in Montreal.</div>
        <div className="flex gap-6"><a href="#" className="hover:text-white">Privacy</a><a href="#" className="hover:text-white">Terms</a><a href="#" className="hover:text-white">Contact</a></div>
      </div>
    </footer></div>)}
