import {writeFile,mkdir} from 'node:fs/promises';
import {profile} from '../src/content.js';
const username=new URL(profile.github).pathname.split('/').filter(Boolean)[0];
const now=new Date();
const headers={Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'retrofolio-public-snapshot'};
async function api(path){const res=await fetch('https://api.github.com'+path,{headers,signal:AbortSignal.timeout(12000)});if(!res.ok)throw Error('GitHub API '+res.status);return res.json()}
let data={status:'unavailable',generatedAt:now.toISOString()};
try{
 const user=await api('/users/'+encodeURIComponent(username));
 let repos=[],partial=false;
 for(let page=1;page<=5;page++){const batch=await api('/users/'+encodeURIComponent(username)+'/repos?type=owner&per_page=100&page='+page);repos.push(...batch.filter(r=>r.private===false&&!r.fork&&r.owner.login.toLowerCase()===username.toLowerCase()));if(batch.length<100)break;if(page===5)partial=true}
 const counts={};for(const r of repos)if(r.language)counts[r.language]=(counts[r.language]||0)+1;
 const days=Array.from({length:28},(_,i)=>({date:new Date(now.getTime()-(27-i)*86400000).toISOString().slice(0,10),count:0}));
 let activityAvailable=true;
 try{const events=await api('/users/'+encodeURIComponent(username)+'/events/public?per_page=100');if(events.length===100)partial=true;for(const e of events){if(e.type!=='PushEvent'||e.public!==true)continue;const day=days.find(d=>d.date===e.created_at?.slice(0,10));if(day)day.count++}}catch{activityAvailable=false;partial=true}
 const commits=[];
 const recent=repos.slice().sort((a,b)=>String(b.pushed_at).localeCompare(String(a.pushed_at))).slice(0,5);
 await Promise.all(recent.map(async r=>{try{const list=await api('/repos/'+encodeURIComponent(username)+'/'+encodeURIComponent(r.name)+'/commits?author='+encodeURIComponent(username)+'&per_page=3');for(const c of list){if(typeof c.html_url!=='string'||!c.html_url.startsWith('https://github.com/'+r.full_name+'/commit/'))continue;const date=c.commit?.author?.date;if(!date)continue;commits.push({repo:r.name,message:String(c.commit.message).split('\n')[0].slice(0,140),date,url:c.html_url})}}catch{partial=true}}));
 data={status:'ok',generatedAt:now.toISOString(),publicRepos:user.public_repos,followers:user.followers,stars:repos.reduce((n,r)=>n+(r.stargazers_count||0),0),languages:Object.entries(counts).map(([name,count])=>({name,count})).sort((a,b)=>b.count-a.count).slice(0,6),days,activityAvailable,commits:commits.sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5),partial};
}catch(error){console.warn('Public GitHub snapshot unavailable:',error.message)}
await mkdir('public',{recursive:true});await writeFile('public/github-activity.json',JSON.stringify(data,null,2)+'\n');
console.log('Public snapshot status:',data.status);
