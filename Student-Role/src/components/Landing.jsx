import {IM} from '../data'
import Logo from './Logo'
const T=[["Ayesha Malik","English Specialist","4.9 (12k+)"],["Usman Ahmad","Mathematics Expert","4.9 (15k+)"],["Sarah Khan","Programming Tutor","4.9 (8k+)"],["Ahmed Raza","Science Expert","4.8 (10k+)"],["Fatima Noor","Physics Tutor","4.9 (7k+)"]]
const Q=["AVENQORI has completely changed the way I learn. — Zainab Fatima, Pakistan","The AI Study Planner is a game changer! — Ali Raza, UK","Best learning platform ever! — Muhammad Usman, USA"]
export default function Landing(){return <>
<nav className="top"><Logo/>{['Home','Courses','Find a Tutor','Features','Pricing','About'].map(x=><a key={x} className="l" href="#home">{x}</a>)}<span className="sp"/><a className="btn o" href="#login">Login</a><a className="btn" href="#signup">Sign Up →</a></nav>
<div className="lh"><div><span className="pill" style={{background:'#e9defd',color:'var(--p)'}}>✨ AI-Powered Learning Platform</span>
<h1>Learn Smarter, Grow Bigger with <em>AVENQORI</em></h1><p>Connect with verified tutors, access world-class courses, and achieve your goals — anytime, anywhere.</p>
<a className="btn" href="#signup">Start Learning Free →</a> <a className="btn o" href="#login">▶ Watch Demo</a><p>Trusted by 500K+ learners worldwide ⭐ 4.9/5</p></div>
<div className="art"><img src={IM.hl} alt=""/></div></div>
<div className="card strip"><div>▶ Smart Courses & Live Classes</div><div>👥 Verified Tutors</div><div>🤖 AI Study Planner</div><div>🛡 Secure & Trusted</div><div>🌐 Multi-Language Support</div><div>🏆 Certificates & Rewards</div></div>
<div className="sec"><h2>Find Your Perfect Tutor</h2><div className="row">{T.map((t,i)=><div className="card" key={t[0]}><div className="av"><img src={IM['t'+(i+1)]} alt=""/></div><b>{t[0]}</b><small style={{display:'block',color:'var(--mu)'}}>{t[1]} · ⭐ {t[2]}</small><a className="btn" style={{marginTop:10,display:'block',textAlign:'center'}} href="#tutors">Book Now →</a></div>)}</div></div>
<div className="sec row">{[['500K+','Active Learners'],['50K+','Expert Tutors'],['10K+','Premium Courses'],['4.9/5','User Rating'],['150+','Countries']].map(s=><div className="card" key={s[1]}><b style={{fontSize:24}}>{s[0]}</b><br/>{s[1]}</div>)}</div>
<div className="sec"><h2>Trusted by Learners Worldwide</h2><div className="row">{Q.map(q=><div className="card" key={q}>“{q}”<div>⭐⭐⭐⭐⭐</div></div>)}<div className="prem"><h3>🚀 Ready to Start Your Learning Journey?</h3><a className="btn g" href="#signup">Create Free Account →</a></div></div></div>
<footer><Logo/><div>Quick Links<br/>Home · Courses · Find a Tutor · About Us</div><div>Support<br/>Help Center · Contact Us · Privacy Policy · Terms</div><div>© 2026 AVENQORI. All rights reserved.</div></footer></>}
