import {profile,projects} from './content.js';

export const commandNames=['help','about','projects','skills','clear','date','whoami','github','ls','pwd','open'];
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
   help:'Commands: '+commandNames.join(', ')+'\nTry: open works',
   about:profile.name+' — '+profile.intro,
   projects:projects.map(p=>p.title).join('\n'),
   skills:profile.interests.join(' / '),
   date:now.toLocaleString(),
   whoami:profile.name,
   github:profile.github,
   ls:'home/  works/  journal/  lab/  about/  contact/  resume/',
   pwd:'/retrofolio'
 };
 return {type:'text',text:Object.hasOwn(replies,command)?replies[command]:'Unknown command. Type help.'};
}
