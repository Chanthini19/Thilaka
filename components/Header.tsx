"use client"
import {useState,useEffect,useRef} from "react"
import {anchor,navigation,profile} from "../data/profile"

export function Header(){
  const [open,toggle]=useState(false)
  const [dark,theme]=useState(false)
  const [past,scroll]=useState(false)
  const menu=useRef<HTMLButtonElement>(null)
  function apply(value:boolean){
    document.documentElement.classList.toggle("dark",value)
    theme(value)
  }
  useEffect(()=>{
    apply(localStorage.theme==="dark")
    const check=()=>scroll(window.scrollY>12)
    check()
    window.addEventListener("scroll",check)
    return ()=>window.removeEventListener("scroll",check)
  },[])
  return <header className={past||open?"scrolled":""} onKeyDown={e=>{
    if(e.key==="Escape"&&open){toggle(false);menu.current?.focus()}
  }} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))toggle(false)}}>
    <a href="#top" aria-label={profile.name+" home"} onClick={()=>toggle(false)}>
      <svg width="38" height="36" viewBox="0 0 58 48" fill="currentColor" aria-hidden="true">
        <path d="M0 43 19 5h7l18 38h-9l-3-7H16l4-8h8l-6-12L9 43zM30 5h28l-4 8h-6v24l-8-17v-7h-6z"/>
      </svg>
      <span>{profile.name}</span>
    </a>
    <div className="flex items-center gap-[1vw]">
      <button ref={menu} className="control menu" aria-label="Menu" aria-expanded={open} aria-controls="navigation" onClick={()=>toggle(!open)}>{open?"✕":"☰"}</button>
      <nav id="navigation" className={open?"expanded":""}>
        {navigation.map(label=><a key={label} href={anchor(label)} onClick={()=>toggle(false)}>{label}</a>)}
      </nav>
      <button aria-label="Dark mode" aria-pressed={dark} className="control" onClick={()=>{apply(!dark);localStorage.theme=dark?"light":"dark"}}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          {dark?<><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>:<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z"/>}
        </svg>
      </button>
    </div>
  </header>
}
