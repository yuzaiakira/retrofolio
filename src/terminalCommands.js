import {profile,projects,terminal} from './content.js';

export const commandNames=['help','about','projects','skills','clear','date','whoami','github','ls','pwd','open','history',...Object.keys(terminal.customCommands)];
const pages={home:'/',works:'/works',projects:'/works',journal:'/journal',lab:'/lab',about:'/about',contact:'/contact',resume:'/resume'};
export function resolveCommand(raw,now=new Date()){
 const [command,...args]=raw.trim().toLowerCase().split(/\s+/);
 if(!command)return {type:'empty'};
 if(command==='clear')return {type:'clear'};
 if(command==='open'){
   const page=args.join(' ');
   return Object.hasOwn(pages,page)?{type:'navigate',path:pages[page],text:'Opening '+page+'…'}:{type:'text',text:'Usage: open <home|works|journal|lab|about|contact|resume>'};
 }
 const replies={
   history:'Command history is available in the workstation shell.',
   help:'Commands: '+commandNames.join(', ')+'\nTry: open works',
   about:profile.name+' — '+profile.intro,
   projects:projects.map(p=>p.title).join('\n'),
   skills:profile.interests.join(' / '),
   date:now.toLocaleString(),
   whoami:profile.name,
   github:profile.github||'No GitHub profile configured.',
   ls:'home/  works/  journal/  lab/  about/  contact/  resume/',
   pwd:'/'+terminal.hostname,
   ...terminal.customCommands
 };
 return {type:'text',text:Object.hasOwn(replies,command)?replies[command]:'Unknown command. Type help.'};
}

export function completeCommand(raw){
 const value=raw.toLowerCase();
 let candidates,prefix;
 if(value.startsWith('open ')){prefix='open ';candidates=Object.keys(pages).map(page=>prefix+page);}
 else {prefix='';candidates=commandNames;}
 const matches=candidates.filter(c=>c.startsWith(value));
 if(!matches.length)return {value:raw,matches};
 if(matches.length===1)return {value:matches[0]+(matches[0]==='open'?' ':''),matches};
 let common=matches[0];while(!matches.every(c=>c.startsWith(common)))common=common.slice(0,-1);
 return {value:common.length>value.length?common:raw,matches};
}
