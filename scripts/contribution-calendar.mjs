// Read only the calendar that GitHub exposes to signed-out visitors.
// This HTML endpoint is not a versioned API; reject incomplete or changed markup.
function attr(tag,name){
 const m=tag.match(new RegExp('\\b'+name+'\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27)','i'));
 return m?.[1]??m?.[2];
}
function countFromText(text){
 const plain=text.replace(/<[^>]*>/g,' ').replace(/&nbsp;|&#160;/g,' ').replace(/\s+/g,' ').trim();
 if(/^No contributions\b/i.test(plain))return 0;
 const m=plain.match(/^([\d,]+)\s+contributions?\b/i);
 return m?Number(m[1].replace(/,/g,'')):null;
}
export function parseContributionCalendar(html,now=new Date()){
 const tooltips=new Map();
 for(const m of html.matchAll(/<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/gi)){
  const id=attr(m[1],'for');if(id)tooltips.set(id,countFromText(m[2]));
 }
 const today=now.toISOString().slice(0,10),days=new Map();
 for(const m of html.matchAll(/<td\b[^>]*>/gi)){
  const tag=m[0],date=attr(tag,'data-date'),rawLevel=attr(tag,'data-level');
  if(!date||rawLevel===undefined||!/^\d{4}-\d{2}-\d{2}$/.test(date)||date>today)continue;
  const time=Date.parse(date+'T00:00:00Z');
  if(!Number.isFinite(time)||new Date(time).toISOString().slice(0,10)!==date)throw Error('Invalid contribution date');
  const level=Number(rawLevel);
  if(!/^[0-4]$/.test(rawLevel))throw Error('Invalid contribution level');
  const rawCount=attr(tag,'data-count');
  const count=rawCount!==undefined&&/^\d+$/.test(rawCount)?Number(rawCount):tooltips.get(attr(tag,'id'));
  if(!Number.isSafeInteger(count)||count<0||(level===0)!==(count===0))throw Error('Missing or inconsistent contribution count for '+date);
  if(days.has(date))throw Error('Duplicate contribution date');
  days.set(date,{date,count,level});
 }
 const sorted=[...days.values()].sort((a,b)=>a.date.localeCompare(b.date));
 if(sorted.length<365||sorted.length>372)throw Error('Unexpected public calendar length: '+sorted.length);
 for(let i=1;i<sorted.length;i++)if(Date.parse(sorted[i].date)-Date.parse(sorted[i-1].date)!==86400000)throw Error('Incomplete public calendar');
 if(Date.parse(today)-Date.parse(sorted.at(-1).date)>86400000)throw Error('Stale public calendar');
 return {source:'github-public-profile',days:sorted,total:sorted.reduce((sum,d)=>sum+d.count,0),from:sorted[0].date,to:sorted.at(-1).date};
}
export async function fetchContributionCalendar(username,now=new Date(),fetcher=fetch){
 const url='https://github.com/users/'+encodeURIComponent(username)+'/contributions';
 const res=await fetcher(url,{headers:{Accept:'text/html','Accept-Language':'en-US,en;q=0.9','User-Agent':'retrofolio-public-calendar'},signal:AbortSignal.timeout(15000)});
 if(!res.ok)throw Error('Public contribution calendar HTTP '+res.status);
 return parseContributionCalendar(await res.text(),now);
}
