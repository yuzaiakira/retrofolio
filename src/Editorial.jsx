import React,{useEffect,useState} from 'react';
import {Terminal} from './Terminal.jsx';

export function AnimatedHeadline(){return <h1 className="animated-headline" aria-label="THINK. CODE. CREATE.">{['THINK.','CODE.','CREATE.'].map((word,i)=><span className={'headline-line '+(i===2?'accent':'')} key={word} style={{'--word-index':i}}><span className="headline-word">{word}</span>{i<2&&<span className="headline-space"> </span>}</span>)}</h1>}
export function Workstation(){
  const [boot,setBoot]=useState(0);
  return <div className="workstation crt-workstation">
    <div className="crt-case">
      <div className="crt-nameplate"><span>RETRO / 86</span><span>PERSONAL COMPUTER</span></div>
      <div className="crt-bezel">
        <div key={boot} className="workstation-scene crt-screen">
          <Terminal variant="crt" inputLabel="Workstation command" />
        </div>
      </div>
      <div className="crt-controls">
        <div className="crt-vents" aria-hidden="true"><i/><i/><i/><i/><i/></div>
        <div className="machine-status"><span className="status-light" aria-hidden="true"/><span>SYSTEM READY</span></div>
        <button className="boot-button" onClick={()=>setBoot(n=>n+1)}><span aria-hidden="true">↻</span> Replay startup</button>
      </div>
    </div>
    <div className="crt-stand" aria-hidden="true"><div/><div/></div>
    <p className="crt-caption" id="crt-shell-instructions">Click the screen and type <code>help</code>, then press Enter. ↑ ↓ history · Tab complete · Shift+Tab leaves the shell.</p>
  </div>
}
export function ReadingProgress({path}){const [progress,setProgress]=useState(0);useEffect(()=>{let frame=0;function update(){frame=0;const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?Math.min(1,Math.max(0,window.scrollY/max)):0)}function schedule(){if(!frame)frame=requestAnimationFrame(update)}update();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);cancelAnimationFrame(frame)}},[path]);return <div className="reading-progress" aria-hidden="true" style={{transform:'scaleX('+progress+')'}}/>}
export function useReveal(ref,path){useEffect(()=>{if(!ref.current||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}})},{threshold:.08});ref.current.querySelectorAll('.section,.project-card,.article-row,.focus-card,.lab-panel,.archive-note,.contact-banner,.detail-section,.next-entry').forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight)observer.observe(el)});return()=>observer.disconnect()},[ref,path])}
export function CopyButton({value,label='Copy'}){const [status,setStatus]=useState('');async function copy(){try{await navigator.clipboard.writeText(value);setStatus('Copied to clipboard.')}catch{setStatus('Copy unavailable. Select the displayed value manually.')}}return <span className="copy-control"><button className="button" onClick={copy}>{label}</button><span className="copy-status" role="status">{status}</span></span>}
const palettes=[{name:'Paper & graphite',colors:['#F3F0E5','#30352E','#925039','#A9B393','#E9E5D7']},{name:'Midnight terminal',colors:['#20231F','#EEE9DA','#E0A17E','#C3CAAC','#505648']},{name:'Copper arcade',colors:['#E8D8B8','#3B342E','#A85F3D','#617B72','#D1AA6A']}];
export function PaletteLab(){const [selected,setSelected]=useState(0);const palette=palettes[selected];return <section className="lab-panel palette-lab"><div><p className="eyebrow">Experiment 002 / Color study</p><h2>Retro palette explorer</h2><p>Switch between three curated palettes and copy the colors for your next project.</p><div className="filter-buttons palette-options" aria-label="Choose palette">{palettes.map((p,i)=><button key={p.name} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{p.name}</button>)}</div><CopyButton value={palette.colors.join(', ')} label="Copy palette"/></div><div className="palette-preview" key={palette.name}><div className="palette-sample" style={{background:palette.colors[0],color:palette.colors[1],borderColor:palette.colors[1]}}><span style={{color:palette.colors[1]}}>COLOR STUDY / 0{selected+1}</span><strong>PIXEL<br/>TYPE.</strong><div style={{background:palette.colors[2]}} className="palette-sample-accent"/><div style={{background:palette.colors[3]}} className="palette-sample-shape"/></div><div className="palette-swatches">{palette.colors.map(c=><div key={c}><div style={{background:c}}/><code>{c}</code></div>)}</div></div></section>}
