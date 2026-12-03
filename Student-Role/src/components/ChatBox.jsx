import {useState,useRef,useEffect} from 'react'
export default function ChatBox({msgs,onSend,h=340,ph='Type your message…'}){
  const [v,setV]=useState(''),r=useRef()
  useEffect(()=>{if(r.current)r.current.scrollTop=r.current.scrollHeight},[msgs])
  const go=()=>{if(v.trim()){onSend(v.trim());setV('')}}
  return <div className="chat">
    <div ref={r} style={{maxHeight:h,overflow:'auto'}}>{msgs.map((x,i)=><div key={i} className={'b'+(x[0]==='out'?' me2':'')}>{x[1]}</div>)}</div>
    <div className="cin"><input type="text" placeholder={ph} value={v} onChange={e=>setV(e.target.value)} onKeyDown={e=>e.key==='Enter'&&go()}/>
      <button className="btn" onClick={go} aria-label="Send"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg></button></div>
  </div>}
