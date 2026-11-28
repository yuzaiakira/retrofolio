import React,{useEffect,useRef,useState} from 'react';
import {resolveCommand} from './terminalCommands.js';

const bootLines=[
 {kind:'system',text:'RETROFOLIO BIOS  v1.0'},
 {kind:'system',text:'[OK] Portfolio shell loaded.'},
 {kind:'text',text:'Welcome, visitor. Type help to explore.'}
];
export function Terminal({variant='lab',inputLabel='Terminal command'}){
 const [lines,setLines]=useState(()=>variant==='crt'?bootLines:[{kind:'system',text:'Retrofolio shell 1.0'},{kind:'text',text:'Type help to list available commands.'}]);
 const [value,setValue]=useState('');
 const output=useRef(null),input=useRef(null),history=useRef([]),cursor=useRef(0),draft=useRef('');
 function run(raw){
   const command=raw.trim().slice(0,200);
   if(!command)return;
   history.current=[...history.current.slice(-49),command];
   cursor.current=history.current.length;
   draft.current='';setValue('');
   const result=resolveCommand(command);
   if(result.type==='clear'){setLines([]);return}
   setLines(prev=>[...prev.slice(-78),{kind:'command',text:'$ '+command},{kind:'text',text:result.text}]);
   if(result.type==='navigate')location.hash=result.path;
 }
 function recall(e){
   if(e.key!=='ArrowUp'&&e.key!=='ArrowDown')return;
   e.preventDefault();const list=history.current;
   if(cursor.current===list.length&&e.key==='ArrowUp')draft.current=value;
   cursor.current=Math.max(0,Math.min(list.length,cursor.current+(e.key==='ArrowUp'?-1:1)));
   setValue(cursor.current===list.length?draft.current:list[cursor.current]);
 }
 useEffect(()=>{if(output.current)output.current.scrollTop=output.current.scrollHeight},[lines]);
 return <div className={'terminal-box terminal-'+variant}>
   {variant==='crt'&&<div className="terminal-screen-header"><span>AKIRA@RETROFOLIO</span><span>80 COL / WEB</span></div>}
   <div ref={output} className="terminal-output" role="log" aria-label="Terminal output" aria-live="polite" tabIndex={0}>{lines.map((l,i)=><div className={'terminal-line '+l.kind} key={i}>{l.text}</div>)}</div>
   <form onSubmit={e=>{e.preventDefault();run(value)}}><label><span aria-hidden="true">$</span><input ref={input} aria-label={inputLabel} value={value} onChange={e=>setValue(e.target.value)} onKeyDown={recall} autoComplete="off" autoCapitalize="none" spellCheck="false" maxLength={200} placeholder="help"/></label><button type="submit">Run</button></form>
   <div className="terminal-shortcuts" aria-label="Quick commands">{['help','projects','about','clear'].map(cmd=><button type="button" key={cmd} onClick={()=>{run(cmd);input.current?.focus({preventScroll:true})}}>{cmd}</button>)}</div>
 </div>
}
