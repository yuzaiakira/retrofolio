import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {resolveCommand,completeCommand} from './terminalCommands.js';
import {terminal,shellPrompt} from './content.js';

const bootLines=terminal.bootMessages.map((text,i)=>({kind:i<2?'system':'text',text}));
export function Terminal(props){return props.variant==='crt'?<CrtShell inputLabel={props.inputLabel}/>:<LabTerminal {...props}/>}
function LabTerminal({variant='lab',inputLabel='Terminal command'}){
 const [lines,setLines]=useState(()=>variant==='crt'?bootLines:[{kind:'system',text:terminal.labWelcome},{kind:'text',text:'Type help to list available commands.'}]);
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
   {variant==='crt'&&<div className="terminal-screen-header"><span>{(terminal.username+'@'+terminal.hostname).toUpperCase()}</span><span>80 COL / WEB</span></div>}
   <div ref={output} className="terminal-output" role="log" aria-label="Terminal output" aria-live="polite" tabIndex={0}>{lines.map((l,i)=><div className={'terminal-line '+l.kind} key={i}>{l.text}</div>)}</div>
   <form onSubmit={e=>{e.preventDefault();run(value)}}><label><span aria-hidden="true">$</span><input ref={input} aria-label={inputLabel} value={value} onChange={e=>setValue(e.target.value)} onKeyDown={recall} autoComplete="off" autoCapitalize="none" spellCheck="false" maxLength={200} placeholder="help"/></label><button type="submit">Run</button></form>
   <div className="terminal-shortcuts" aria-label="Quick commands">{['help','projects','about','clear'].map(cmd=><button type="button" key={cmd} onClick={()=>{run(cmd);input.current?.focus({preventScroll:true})}}>{cmd}</button>)}</div>
 </div>
}

const prompt=shellPrompt;
function CrtShell({inputLabel='Workstation command'}){
 const [lines,setLines]=useState(bootLines),[value,setValue]=useState('');
 const screen=useRef(null),input=useRef(null),history=useRef([]),cursor=useRef(0),draft=useRef('');
 const append=(...entries)=>setLines(prev=>[...prev.slice(-198),...entries]);
 function bottom(){const el=screen.current;if(el)el.scrollTop=el.scrollHeight}
 useLayoutEffect(()=>{const el=input.current;if(el){el.style.height='auto';el.style.height=el.scrollHeight+'px'}bottom()},[lines,value]);
 function run(){
   const command=value.trim();
   setValue('');draft.current='';
   if(!command){append({kind:'command',text:prompt});cursor.current=history.current.length;return}
   history.current=[...history.current.slice(-99),command];cursor.current=history.current.length;
   if(command==='history'){append({kind:'command',text:prompt+' '+command},{kind:'text',text:history.current.map((c,i)=>String(i+1).padStart(3)+'  '+c).join('\n')});return}
   const result=resolveCommand(command);
   if(result.type==='clear'){setLines([]);return}
   append({kind:'command',text:prompt+' '+command},{kind:'text',text:result.text});
   if(result.type==='navigate')location.hash=result.path;
 }
 function key(e){
   if(e.nativeEvent.isComposing)return;
   if(e.key==='Enter'){e.preventDefault();run();return}
   if(e.key==='ArrowUp'||e.key==='ArrowDown'){
     e.preventDefault();const list=history.current;
     if(cursor.current===list.length&&e.key==='ArrowUp')draft.current=value;
     cursor.current=Math.max(0,Math.min(list.length,cursor.current+(e.key==='ArrowUp'?-1:1)));
     setValue(cursor.current===list.length?draft.current:list[cursor.current]);return
   }
   if(e.key==='Tab'&&!e.shiftKey&&value.trim()){
     const result=completeCommand(value);
     if(!result.matches.length)return; // Normal tab navigation if there is no completion.
     e.preventDefault();
     if(result.value!==value)setValue(result.value);
     else append({kind:'command',text:prompt+' '+value},{kind:'text',text:result.matches.join('  ')});
     return
   }
   if(e.ctrlKey&&!e.metaKey&&!e.altKey){
     const key=e.key.toLowerCase();
     if(key==='l'){e.preventDefault();setLines([])}
     if(key==='u'){e.preventDefault();setValue('')}
     if(key==='c'&&input.current.selectionStart===input.current.selectionEnd&&!window.getSelection()?.toString()){
       e.preventDefault();append({kind:'command',text:prompt+' '+value+'^C'});setValue('');draft.current='';cursor.current=history.current.length;
     }
   }
 }
 function focusScreen(e){
   if(e.target===input.current||window.getSelection()?.toString())return;
   input.current?.focus({preventScroll:true});bottom();
 }
 return <div className="terminal-box terminal-crt crt-shell">
   <div className="terminal-screen-header"><span>{(terminal.username+'@'+terminal.hostname).toUpperCase()}</span><span>{terminal.screenLabel}</span></div>
   <div className="shell-scroll" ref={screen} onClick={focusScreen}>
     <div className="shell-history" role="log" aria-label="Terminal output" aria-live="polite">
       {lines.map((l,i)=><div className={'terminal-line '+l.kind} key={i}>{l.text}</div>)}
     </div>
     <form className="shell-prompt" onSubmit={e=>{e.preventDefault();run()}}>
       <span className="shell-prompt-label" aria-hidden="true">{prompt}</span>
       <textarea ref={input} aria-label={inputLabel} aria-describedby="crt-shell-instructions" rows={1} value={value} onChange={e=>setValue(e.target.value.replace(/[\r\n]/g,' '))} onKeyDown={key} autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go" maxLength={200}/>
       {!value&&<span className="shell-block-cursor" aria-hidden="true"/>}
     </form>
   </div>
 </div>
}
