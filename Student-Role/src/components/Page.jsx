import {useState} from 'react'
import {P,IM,PI} from '../data'
import ChatBox from './ChatBox'
const nm=s=>s.replace(/\s*✔/,'').trim()
const clean=s=>s.replace(/^[^A-Za-z0-9]+/,'')
const INIT={"Sara Khan":[["in","Hello Ahmed! 👋 How are you doing with the Python course?"],["out","Hi Sara! I’m good, but I have some doubts in loops and functions."],["in","Sure! I’ll share the notes and a short video on that topic."],["out","Thank you so much! 🙏"],["in","📄 Python_Loops_Notes.pdf · 2.4 MB · Download"]]}
const DEF=[["in","Hi Ahmed! How can I help you today?"]]
export default function Page({k,q,say,setModal,prem}){
  const d=P[k]
  const [tab,setTab]=useState(0),[st,setSt]=useState({}),[sw,setSw]=useState((d.sw||[]).map(x=>x.split('|')[2]==='1'))
  const [cur,setCur]=useState('Sara Khan'),[CH,setCH]=useState(INIT)
  const m=(d.tabs[tab]||'').match(/^(In Progress|Completed|Upcoming|Cancelled|Unread|Read)/)
  const items=d.it.map((x,i)=>({...x,i,...(st[i]||{})})).filter(x=>(!m||!x.pl||x.pl===m[1])&&(x.t+x.m+x.d).toLowerCase().includes(q.toLowerCase()))
  const patch=(i,v)=>setSt(s=>({...s,[i]:{...s[i],...v}}))
  const act=x=>{const t=x.b,n=nm(x.t)
    if(t==='Book Now')setModal({t:'book',n})
    else if(/^Join Class/.test(t))say('Joining '+n+'…')
    else if(/Continue Learning|Start Course/.test(t))say('Opening '+n+'…')
    else if(/Download Certificate/.test(t))say('Downloading certificate…')
    else if(t==='View Certificate')location.hash='certificates'
    else if(t==='Details')say(n+' – details')
    else if(t==='Open')setCur(n)
    else if(t==='Start'||t==='Done'){const dn=t==='Start';patch(x.i,{pl:dn?'Completed':'Pending',b:dn?'Done':'Start'});say(dn?'Marked as completed ✅':'Marked as pending')}
    else if(t==='›'){if(x.pl)patch(x.i,{pl:'Read'});else patch(x.i,{ans:!x.ans})}}
  const send=v=>{const c=cur;setCH(s=>({...s,[c]:[...(s[c]||DEF),['out',v]]}));setTimeout(()=>setCH(s=>({...s,[c]:[...s[c],['in','Thanks for your message! I’ll get back to you shortly. 😊']]})),900)}
  return <>
    <section className="hero"><div><h1>{d.t}</h1><p>{d.s}</p></div><i className="script">{d.q}</i><img className="ha" src={IM['h_'+k]} alt=""/></section>
    <div className="stats">{d.st.map(s=><div className="card" key={s[1]} onClick={k==='help'?()=>say(s[1]+' – opening…'):undefined}><b>{s[0]}</b><span>{s[1]}</span></div>)}</div>
    <div className="cols"><div>
      <div className="tabs">{d.tabs.map((t,i)=><span key={t} className={i===tab?'on':''} onClick={()=>setTab(i)}>{t}</span>)}</div>
      {d.ring&&<div className="card it"><div className="ring" style={{'--v':d.ring+'%'}}><b>{d.ring}%</b></div><div className="m"><h4>Your Learning Progress</h4><small>Courses Completed 3/4 · Learning Hours 24.5 hrs · Streak 12 Days 🔥</small></div></div>}
      {d.chat&&<div className="card"><b>{cur} ✔</b> <small>Online</small><ChatBox key={cur} msgs={CH[cur]||DEF} onSend={send}/></div>}
      {d.sw&&<div className="card">{d.sw.map((x,i)=>{const [a,b]=x.split('|');return <div className="sw" key={a}><div><b>{a}</b><small style={{display:'block',color:'var(--mu)'}}>{b}</small></div><u className={sw[i]?'':'off'} onClick={()=>setSw(s=>s.map((v,j)=>j===i?!v:v))}/></div>})}</div>}
      {items.map(x=><div className="card it" key={x.i}>
        {PI[k]&&PI[k][x.i]&&<div className="th"><img src={IM[PI[k][x.i]]} alt=""/></div>}
        <div className="m"><h4>{clean(x.t)}{x.pl&&<span className="pill">{x.pl}</span>}</h4><small>{x.m}</small><small>{x.d}</small>
          {x.p!=null&&<><div className="bar2"><i style={{width:x.p+'%'}}/></div><small>{x.p}%</small></>}
          {x.ans&&<small style={{marginTop:6,color:'var(--tx)'}}>Please check Watch Tutorials or write to support@avenqori.com and we’ll help you right away.</small>}</div>
        {x.b&&<button className="btn" onClick={()=>act(x)}>{x.b}</button>}</div>)}
    </div>
    <aside>{d.side.map(s=>{const [a,b]=s.split('|');return <div className="card" key={s}>{b?<><b>{a}</b><p style={{color:'var(--mu)',fontSize:13,marginTop:6}}>{b}</p></>:<p style={{fontSize:13}}>{a}</p>}</div>})}
      <div className="prem"><h3>AI Learning Assistant</h3><div>Ask anything, get instant help!</div><img className="rb" src={IM.rb} alt=""/><button className="btn o" onClick={()=>setModal({t:'ai'})}>Chat Now →</button></div>
      <div className="prem" style={{marginTop:12}}><h3>Upgrade to Premium</h3><div>Get unlimited access to all courses, priority support and more!</div><img className="rb" src={IM.gf} alt=""/><button className="btn g" onClick={prem}>Go Premium →</button></div>
    </aside></div></>}
