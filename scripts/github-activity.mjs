import {writeFile,mkdir} from 'node:fs/promises';
import {githubUser,activityEnabled} from '../src/content.js';
import {fetchContributionCalendar} from './contribution-calendar.mjs';
const username=githubUser;
const now=new Date();
const headers={Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'retrofolio-public-snapshot'};
async function api(path){const res=await fetch('https://api.github.com'+path,{headers,signal:AbortSignal.timeout(12000)});if(!res.ok)throw Error('GitHub API '+res.status);return res.json()}
let data={status:'unavailable',username,generatedAt:now.toISOString()};
try{
 if(!activityEnabled)throw Error('GitHub activity disabled or no profile configured');
 const user=await api('/users/'+encodeURIComponent(username));
 let repos=[],partial=false;
 for(let page=1;page<=5;page++){const batch=await api('/users/'+encodeURIComponent(username)+'/repos?type=owner&per_page=100&page='+page);repos.push(...batch.filter(r=>r.private===false&&!r.fork&&r.owner.login.toLowerCase()===username.toLowerCase()));if(batch.length<100)break;if(page===5)partial=true}
 const counts={};for(const r of repos)if(r.language)counts[r.language]=(counts[r.language]||0)+1;
 let calendar=null;
 try{calendar=await fetchContributionCalendar(username,now);console.log('Public contribution calendar:',calendar.days.length,'days,',calendar.total,'contributions')}catch(error){partial=true;console.warn('Public contribution calendar unavailable:',error.message)}
 const commits=[];
 const recent=repos.slice().sort((a,b)=>String(b.pushed_at).localeCompare(String(a.pushed_at))).slice(0,5);
 await Promise.all(recent.map(async r=>{try{const list=await api('/repos/'+encodeURIComponent(username)+'/'+encodeURIComponent(r.name)+'/commits?author='+encodeURIComponent(username)+'&per_page=3');for(const c of list){if(typeof c.html_url!=='string'||!c.html_url.startsWith('https://github.com/'+r.full_name+'/commit/'))continue;const date=c.commit?.author?.date;if(!date)continue;commits.push({repo:r.name,message:String(c.commit.message).split('\n')[0].slice(0,140),date,url:c.html_url})}}catch{partial=true}}));
 data={status:'ok',username,generatedAt:now.toISOString(),publicRepos:user.public_repos,followers:user.followers,stars:repos.reduce((n,r)=>n+(r.stargazers_count||0),0),languages:Object.entries(counts).map(([name,count])=>({name,count})).sort((a,b)=>b.count-a.count).slice(0,6),calendar,commits:commits.sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5),partial};
}catch(error){console.warn('Public GitHub snapshot unavailable:',error.message)}
await mkdir('public',{recursive:true});await writeFile('public/github-activity.json',JSON.stringify(data,null,2)+'\n');
console.log('Public snapshot status:',data.status);
