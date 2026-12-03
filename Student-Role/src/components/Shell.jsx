import {useState} from 'react'
import {NAV,P,IM} from '../data'
import Logo from './Logo'
import Page from './Page'
import ChatBox from './ChatBox'
function Modal({m,close,say}){
  const [msgs,setMsgs]=useState([['in','Hi Ahmed! Ask me anything about your studies.']])
  const ask=v=>{setMsgs(s=>[...s,['out',v]]);setTimeout(()=>setMsgs(s=>[...s,['in','Great question! Break the topic into small steps and practice each one. Want a study plan for it?']]),800)}
  return <div className="ov" onClick={e=>e.target===e.currentTarget&&close()}><div className="mo"><button className="x" onClick={close}>×</button>
    {m.t==='premium'&&<><h3>Go Premium</h3><p style={{marginBottom:14}}>Unlimited access, priority support and exclusive resources.</p><button className="btn" onClick={()=>{close();say('Premium activated! 🎉')}}>Activate Premium</button></>}
    {m.t==='book'&&<><h3>Book {m.n}</h3><input type="date"/><select>{['10:00 AM','12:00 PM','04:00 PM','07:00 PM'].map(x=><option key={x}>{x}</option>)}</select><button className="btn" onClick={()=>{close();say('Booking confirmed with '+m.n+'!')}}>Confirm Booking</button></>}
    {m.t==='ai'&&<><h3>AI Learning Assistant</h3><ChatBox msgs={msgs} onSend={ask} h={220} ph="Ask a question…"/></>}
  </div></div>}
export default function Shell({k}){
  const [q,setQ]=useState(''),[modal,setModal]=useState(null),[toast,setToast]=useState('')
  const say=t=>{setToast(t);setTimeout(()=>setToast(''),2200)}
  const prem=()=>setModal({t:'premium'})
  const theme=()=>{const r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark'}
  return <div className="app">
    <div className="sb"><Logo/>{NAV.map(n=><a key={n[0]} href={'#'+n[0]} className={n[0]===k?'on':''}>{n[1]} {n[2]}{n[3]&&<b>{n[3]}</b>}</a>)}
      <div className="prem"><h3>👑 Go Premium</h3><div>Unlock more features and learn faster!</div><button className="btn g" onClick={prem}>Upgrade Now →</button></div><a href="#home">↩ Logout</a></div>
    <main><div className="bar"><input type="text" placeholder="Search courses, tutors, or anything…" value={q} onChange={e=>setQ(e.target.value)}/><button className="btn o" onClick={theme}>🌓</button>
      <div className="me"><img src={IM.me} alt=""/><div>Ahmed Raza<small style={{display:'block',color:'var(--mu)'}}>Student</small></div></div></div>
      <Page key={k} k={k} q={q} say={say} setModal={setModal} prem={prem}/></main>
    {modal&&<Modal m={modal} close={()=>setModal(null)} say={say}/>}
    {toast&&<div className="ts">{toast}</div>}
  </div>}
