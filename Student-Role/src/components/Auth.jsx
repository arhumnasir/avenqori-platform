import {useState} from 'react'
import {IM} from '../data'
import Logo from './Logo'
export default function Auth({mode}){
  const L=mode==='login',[role,setRole]=useState(0)
  const title=L?(role?'Teach, Inspire and Earn':'Smarter Learning for a Brighter Future'):(role?'Become a Tutor and Make an Impact':'Join AVENQORI and Start Your Learning Journey')
  return <div className="auth"><div className="ab">
    <div className="al"><Logo/><img className="ai" src={IM['a'+((L?0:2)+role+1)]} alt=""/><div><h2>{title}</h2><p style={{opacity:.85}}>{L?'Connect with expert tutors, access world-class courses and achieve your goals.':'✔ Access expert tutors ✔ Join live classes ✔ Get certified ✔ Track your progress'}</p></div><div>500K+ Learners · 50K+ Tutors · 150+ Countries</div></div>
    <div className="ar"><h2>{L?'Welcome Back!':'Create Your Account'}</h2><p style={{color:'var(--mu)'}}>{L?'Login to your AVENQORI account':'Choose your role and sign up to get started'}</p>
      <div className="tog">{['Student','Tutor'].map((x,i)=><button key={x} className={role===i?'on':''} onClick={()=>setRole(i)}>{i?'🧑‍🏫':'🎓'} {x}</button>)}</div>
      {!L&&<input type="text" placeholder="Enter your full name"/>}
      <input type="email" placeholder="Enter your email address"/>
      <input type="password" placeholder={L?'Enter your password':'Create a password'}/>
      {!L&&role===1&&<input type="text" placeholder="Professional Title (Optional) e.g. Mathematics Expert"/>}
      <p style={{fontSize:13,marginBottom:12}}><label><input type="checkbox" defaultChecked/> {L?'Remember me':'I agree to the Terms & Conditions and Privacy Policy'}</label></p>
      <a className="btn" style={{display:'block',textAlign:'center'}} href="#dashboard">{L?'Login →':'Sign Up →'}</a>
      <p style={{textAlign:'center',margin:'14px 0',fontSize:13,color:'var(--mu)'}}>or continue with<br/>🇬 &nbsp; 🍎 &nbsp; 🇫</p>
      <p style={{textAlign:'center',fontSize:13}}>{L?<>Don’t have an account? <a href="#signup" style={{color:'var(--p2)'}}>Sign Up</a></>:<>Already have an account? <a href="#login" style={{color:'var(--p2)'}}>Login</a></>}</p>
    </div></div></div>}
