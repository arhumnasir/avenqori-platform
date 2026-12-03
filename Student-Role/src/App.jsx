import {useState,useEffect} from 'react'
import {P} from './data'
import Landing from './components/Landing'
import Auth from './components/Auth'
import Shell from './components/Shell'
export default function App(){
  const get=()=>location.hash.slice(1)||'home'
  const [h,setH]=useState(get)
  useEffect(()=>{const f=()=>{setH(get());scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
  if(h==='login'||h==='signup')return <Auth mode={h}/>
  if(P[h])return <Shell k={h}/>
  return <Landing/>
}
