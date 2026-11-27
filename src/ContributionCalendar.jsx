import React,{useEffect,useRef,useState} from 'react';
import {profile} from './content.js';
const weekday=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const fmt=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
const monthFmt=new Intl.DateTimeFormat('en-US',{month:'short',timeZone:'UTC'});
const dateOf=d=>new Date(d+'T00:00:00Z');
const describe=d=>fmt.format(dateOf(d.date))+' — '+d.count+' '+(d.count===1?'contribution':'contributions');
export function ContributionCalendar({calendar}){
 const [range,setRange]=useState(365),[selected,setSelected]=useState(null);
 const scroller=useRef(null);
 const days=calendar?.days?.slice(-range)||[],first=days[0],last=days.at(-1);
 const selectedDay=days.find(d=>d.date===selected)||last;
 const offset=first?dateOf(first.date).getUTCDay():0,cols=Math.ceil((offset+days.length)/7);
 const months=[];
 days.forEach((day,i)=>{const date=dateOf(day.date);if(i===0||date.getUTCDate()===1){const column=Math.floor((offset+i)/7)+1;if(!months.some(m=>m.column===column))months.push({column,label:monthFmt.format(date),key:day.date})}});
 const total=days.reduce((sum,d)=>sum+d.count,0);
 useEffect(()=>{if(scroller.current)scroller.current.scrollLeft=scroller.current.scrollWidth},[range,calendar]);
 function move(e,i){const delta={ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1,Home:-i,End:days.length-i-1}[e.key];if(delta===undefined)return;e.preventDefault();const next=days[Math.max(0,Math.min(days.length-1,i+delta))];setSelected(next.date);scroller.current?.querySelector('[data-date="'+next.date+'"]')?.focus()}
 return <section className="contribution-panel"><div className="calendar-heading"><div><h4>GitHub contributions</h4>{first&&<p className="calendar-total"><strong>{total.toLocaleString('en-US')}</strong> contributions <span>{fmt.format(dateOf(first.date))} – {fmt.format(dateOf(last.date))}</span></p>}</div><a href={profile.github+'#contribution-activity'} target="_blank" rel="noopener noreferrer">View on GitHub ↗</a></div>
 {!first?<p className="activity-note" role="status">The public profile calendar is unavailable. Check GitHub for current contributions. No activity counts have been estimated.</p>:<>
 <div className="filter-buttons calendar-ranges" aria-label="Contribution period">{[[28,'28 days'],[90,'90 days'],[365,'1 year']].map(([n,label])=><button key={n} aria-pressed={range===n} onClick={()=>{setRange(n);setSelected(null)}}>{label}</button>)}</div>
 <div className="calendar-scroll" ref={scroller} tabIndex={0} aria-label="Scrollable contribution calendar">
 <div className="calendar-inner" style={{'--calendar-columns':cols}}><div className="calendar-months">{months.map(m=><span key={m.key} style={{gridColumn:m.column}}>{m.label}</span>)}</div><div className="calendar-weekdays">{weekday.map((d,i)=><span key={d}>{i%2===1?d:''}</span>)}</div><div className="contribution-grid" aria-label="Daily contributions">{Array.from({length:offset},(_,i)=><span key={'blank'+i} className="calendar-empty" aria-hidden="true"/>)}{days.map((day,i)=><button type="button" className={'contribution-cell level-'+day.level} key={day.date} data-date={day.date} data-count={day.count} title={describe(day)} aria-label={describe(day)} aria-pressed={selectedDay.date===day.date} tabIndex={selectedDay.date===day.date?0:-1} onClick={()=>setSelected(day.date)} onFocus={()=>setSelected(day.date)} onKeyDown={e=>move(e,i)}/>)}</div></div></div>
 <div className="calendar-footer"><p className="calendar-detail" role="status">{describe(selectedDay)}</p><div className="calendar-legend"><span>Less</span>{[0,1,2,3,4].map(level=><span aria-hidden="true" key={level} className={'contribution-cell level-'+level}/>)}<span>More</span></div></div>
 <p className="activity-note">Source: GitHub's signed-out public profile calendar. It may include anonymized private contribution counts only if already shown publicly by GitHub. No private repository details are collected. Dates follow GitHub's calendar; the one-year view shows the latest 365 available days.</p>
 </>}
 </section>
}
