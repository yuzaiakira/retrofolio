import React,{useEffect,useRef,useState} from 'react';
import {projects,articles} from './content.js';
export const themes=[
{id:'light',name:'Classic Paper',background:'#f3f0e5'},
{id:'dark',name:'Graphite',background:'#20231f'},
{id:'gameboy',name:'Game Boy',background:'#cbd59b'},
{id:'amber',name:'Amber CRT',background:'#201b14'},
{id:'macintosh',name:'Vintage Macintosh',background:'#e7e5df'}
];
export const themeFor=id=>themes.find(t=>t.id===id)||themes[0];
export const nextTheme=id=>themes[(themes.indexOf(themeFor(id))+1)%themes.length].id;
export function ThemeSelect({theme,setTheme}){return <label className="theme-select"><span>Theme</span><select aria-label="Theme" value={theme} onChange={e=>setTheme(e.target.value)}>{themes.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></label>}
const routes=[['Home','/'],['Works','/works'],['Journal','/journal'],['Lab','/lab'],['About','/about'],['Contact','/contact'],['Résumé','/resume']];
export function CommandPalette({open,setOpen,theme,setTheme}){
 const ref=useRef(null),input=useRef(null),previousFocus=useRef(null);
 const [query,setQuery]=useState(''),[active,setActive]=useState(0);
 const commands=[...routes.map(([label,path])=>({label,kind:'Page',path})),...projects.map(p=>({label:p.title,kind:'Project',path:'/works/'+p.slug,keywords:p.stack.join(' ')+' '+p.summary})),...articles.map(a=>({label:a.title,kind:'Article',path:'/journal/'+a.slug,keywords:a.summary+' '+a.category})),...themes.map(t=>({label:t.name,kind:'Theme',theme:t.id,keywords:'color appearance theme'}))];
 const q=query.trim().toLowerCase(),matches=commands.filter(c=>[c.label,c.kind,c.keywords||''].join(' ').toLowerCase().includes(q));
 const selected=Math.min(active,Math.max(0,matches.length-1));
 useEffect(()=>{const shortcut=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setOpen(v=>!v)}};window.addEventListener('keydown',shortcut);return()=>window.removeEventListener('keydown',shortcut)},[setOpen]);
 useEffect(()=>{const dialog=ref.current;if(open&&!dialog.open){previousFocus.current=document.activeElement;setQuery('');setActive(0);dialog.showModal();input.current?.focus()}else if(!open&&dialog.open){dialog.close();previousFocus.current?.focus()}},[open]);
 useEffect(()=>{if(open)ref.current?.querySelector('[data-active=true]')?.scrollIntoView({block:'nearest'})},[selected,open,query]);
 function run(command){if(!command)return;if(command.theme)setTheme(command.theme);else location.hash=command.path;setOpen(false)}
 function key(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();setActive(i=>matches.length?(i+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length:0)}else if(e.key==='Enter'&&e.target===input.current){e.preventDefault();run(matches[selected])}}
 return <dialog ref={ref} className="command-dialog" aria-label="Search site" onCancel={e=>{e.preventDefault();setOpen(false)}} onClick={e=>{if(e.target===ref.current)setOpen(false)}}><div className="command-content" onKeyDown={key}><div className="command-heading"><span className="eyebrow">Command palette / Quick access</span><button className="button" onClick={()=>setOpen(false)}>Close ×</button></div><label className="search"><span>Search pages, projects, articles and themes</span><input ref={input} type="search" value={query} onChange={e=>{setQuery(e.target.value);setActive(0)}} placeholder="Search anything..." /></label><p className="result-count" role="status">{matches.length} results</p><div className="command-results">{matches.map((c,i)=><button key={c.path||c.theme} data-active={i===selected} onPointerEnter={()=>setActive(i)} onClick={()=>run(c)}><span><strong>{c.label}</strong><small>{c.kind}{c.theme===theme?' / Current':''}</small></span><span aria-hidden="true">↵</span></button>)}{!matches.length&&<p>No results. Try a project name or a theme.</p>}</div><p className="command-hint">↑ ↓ Navigate · Enter Select · Esc Close</p></div></dialog>
}
