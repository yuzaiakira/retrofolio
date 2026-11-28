import React,{useEffect,useState} from 'react';
import {profile,githubUser} from './content.js';
import {ContributionCalendar} from './ContributionCalendar.jsx';
const number=n=>typeof n==='number'?n.toLocaleString('en-US'):'—';
export function GitHubActivity(){
 const [snapshot,setSnapshot]=useState(null),[error,setError]=useState(false);
 useEffect(()=>{let mounted=true;fetch(import.meta.env.BASE_URL+'github-activity.json').then(r=>{if(!r.ok)throw Error('Snapshot unavailable');return r.json()}).then(data=>{if(mounted)setSnapshot(data)}).catch(()=>{if(mounted)setError(true)});return()=>{mounted=false}},[]);
 const data=snapshot?.status==='ok'&&snapshot.username?.toLowerCase()===githubUser.toLowerCase()?snapshot:null;
 const max=Math.max(1,...(data?.languages||[]).map(l=>l.count));
 return <div className="activity-panel"><div className="activity-heading"><div><p className="eyebrow">Public data / GitHub</p><h3>Developer activity</h3></div><a className="button" href={profile.github} target="_blank" rel="noopener noreferrer">View GitHub ↗</a></div>
 {!data&&<p role="status">{error||snapshot?'Public activity snapshot is unavailable. Visit GitHub for current data.':'Loading public activity snapshot…'}</p>}
 {data&&<><div className="activity-stats">{[[data.publicRepos,'Public repositories'],[data.stars,'Stars on listed repositories'],[data.followers,'Followers']].map(([value,label])=><div key={label}><strong>{number(value)}</strong><span>{label}</span></div>)}</div>
 <ContributionCalendar calendar={data.calendar}/><div className="activity-subgrid"><div><h4>Primary repository languages</h4>{data.languages.length?data.languages.map(l=><div className="language-row" key={l.name}><span>{l.name}</span><div className="language-track"><div style={{width:100*l.count/max+'%'}}/></div><span>{l.count}</span></div>):<p className="activity-note">No primary languages reported.</p>}</div></div>
 <h4>Latest public commits</h4>{data.commits.length?<ul className="commit-list">{data.commits.map(c=><li key={c.url}><a href={c.url} target="_blank" rel="noopener noreferrer">{c.message}</a><span>{c.repo} · {c.date.slice(0,10)}</span></li>)}</ul>:<p className="activity-note">No recent public commits available in this snapshot.</p>}
 <p className="activity-note">Snapshot: {data.generatedAt.slice(0,10)} UTC · Public non-fork repositories only for stars and languages. {data.partial?'Some API results were unavailable or capped. ':''}Updated at build time.</p></>}
 </div>
}
