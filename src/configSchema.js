// Shared validation for Node (build, snapshot) and browser.
const hex=/^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const colorKeys=['bg','surface','ink','muted','accent','line','strong','button-text','canvas','art','shadow'];
const crtKeys=['case','edge','light','text','screen','phosphor'];
const fail=message=>{throw new Error('retrofolio.config.js: '+message)};
const str=(v,k,allowEmpty=false)=>{if(typeof v!=='string'||(!allowEmpty&&!v.trim()))fail(k+' must be a '+(allowEmpty?'string':'non-empty string'))};
const list=(v,k)=>{if(!Array.isArray(v))fail(k+' must be an array')};
export function githubUsername(value){
 try{const u=new URL(value);const parts=u.pathname.split('/').filter(Boolean);return u.protocol==='https:'&&u.hostname==='github.com'&&parts.length===1&&/^[a-zA-Z0-9-]+$/.test(parts[0])?parts[0]:''}catch{return ''}
}
function url(v,k,optional=false,mail=false){if(optional&&v==='')return;try{const u=new URL(v);if(u.protocol==='https:'||(mail&&u.protocol==='mailto:'))return}catch{}fail(k+' must be an HTTPS URL'+(mail?' or mailto: URL':''))}
function colors(v,keys,k){for(const key of keys)if(!hex.test(v?.[key]||''))fail(k+'.'+key+' must be a hex color')}
function collection(items,kind){list(items,kind);const seen=new Set();for(const item of items){if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug||'')||seen.has(item.slug))fail(kind+' requires unique URL-safe slugs');seen.add(item.slug);for(const key of ['title','category','summary'])str(item[key],kind+'.'+key);list(item.sections,kind+'.sections');for(const pair of item.sections){if(!Array.isArray(pair)||pair.length!==2)fail(kind+'.sections requires [heading, text] pairs');pair.forEach(v=>str(v,kind+'.sections'))}if(kind==='projects'){list(item.stack,'project.stack');item.stack.forEach(v=>str(v,'project.stack'));url(item.url,'project.url',true);for(const key of ['type','status','art'])str(item[key],'project.'+key)}else if(!Number.isFinite(item.minutes)||item.minutes<1)fail('article.minutes must be positive')}}
export function validateConfig(c){
 for(const key of ['site','profile','home','footer','terminal','lab','pixelArt'])if(!c[key]||typeof c[key]!=='object')fail(key+' must be an object');
 const {site,profile,home,footer,terminal,themes,lab}=c;
 for(const key of ['name','description','socialDescription','language','favicon','storageKey'])str(site[key],'site.'+key);
 if(!/^(?:\.\/|\/)[\w./-]+$/.test(site.favicon))url(site.favicon,'site.favicon');
 url(site.url,'site.url');url(site.repository,'site.repository',true);
 if(typeof site.githubActivity!=='boolean'||typeof home.showWorkstation!=='boolean')fail('feature settings must be boolean');
 for(const key of ['name','creditName','intro','bio','aboutSummary','resumeSummary','resumeNote'])str(profile[key],'profile.'+key,true);
 if(!profile.name.trim()||!profile.creditName.trim())fail('profile.name and creditName are required');
 if(profile.github!==''&&!githubUsername(profile.github))fail('profile.github must be a GitHub user profile URL or empty');
 list(profile.interests,'profile.interests');profile.interests.forEach(v=>str(v,'profile.interests'));
 list(profile.links,'profile.links');for(const link of profile.links){str(link.label,'link.label');url(link.url,'link.url',false,true)}
 for(const key of ['experience','education']){list(profile[key],'profile.'+key);for(const row of profile[key])for(const field of ['title','organization','period','description'])str(row[field],key+'.'+field,true)}
 list(home.headline,'home.headline');if(!home.headline.length)fail('home.headline must contain text');home.headline.forEach(v=>str(v,'home.headline'));
 for(const key of ['issue','edition','contactTitle','workstationTitle','workstationCaption'])str(home[key],'home.'+key,true);
 list(home.focusAreas,'home.focusAreas');for(const row of home.focusAreas)for(const key of ['title','description','art'])str(row[key],'focusAreas.'+key);
 list(home.process,'home.process');for(const row of home.process)if(!Array.isArray(row)||row.length!==2||row.some(v=>typeof v!=='string'))fail('home.process requires [heading, text] pairs');
 str(footer.tagline,'footer.tagline',true);str(footer.creditPrefix,'footer.creditPrefix',true);url(footer.creditUrl,'footer.creditUrl',true,true);
 for(const key of ['username','hostname','directory','machineName','machineLabel','screenLabel','status','labWelcome'])str(terminal[key],'terminal.'+key);
 list(terminal.bootMessages,'terminal.bootMessages');terminal.bootMessages.forEach(v=>str(v,'terminal.bootMessages'));
 if(!terminal.customCommands||typeof terminal.customCommands!=='object'||Array.isArray(terminal.customCommands))fail('terminal.customCommands must be a text map');
 const reserved=['help','about','projects','skills','clear','date','whoami','github','ls','pwd','open','history','constructor','prototype','__proto__'];
 for(const [name,value] of Object.entries(terminal.customCommands)){if(!/^[a-z][a-z0-9-]*$/.test(name)||reserved.includes(name))fail('invalid or reserved custom command '+name);str(value,'terminal.customCommands.'+name,true)}
 list(themes,'themes');const ids=new Set();for(const t of themes){if(!/^[a-z][a-z0-9-]*$/.test(t.id||'')||ids.has(t.id))fail('theme IDs must be unique CSS-safe names');ids.add(t.id);str(t.name,'theme.name');if(!['light','dark'].includes(t.scheme))fail('theme.scheme must be light or dark');colors(t.tokens,colorKeys,'theme '+t.id);colors(t.crt,crtKeys,'theme '+t.id+' CRT')}
 if(!ids.has('light')||!ids.has('dark')||(site.defaultTheme!=='system'&&!ids.has(site.defaultTheme)))fail('light and dark themes and a valid defaultTheme are required');
 colors(c.pixelArt,['ink','shadow','case','screen','accent','paper'],'pixelArt');
 list(lab.paintColors,'lab.paintColors');if(!lab.paintColors.includes(lab.defaultPaint)||lab.paintColors.some(v=>v!==''&&!hex.test(v)))fail('invalid lab paint colors/defaultPaint');
 list(lab.palettes,'lab.palettes');if(!lab.palettes.length)fail('lab.palettes needs at least one palette');for(const p of lab.palettes){str(p.name,'palette.name');if(!Array.isArray(p.colors)||p.colors.length!==5||p.colors.some(v=>!hex.test(v)))fail('each palette needs five hex colors')}
 collection(c.projects,'projects');collection(c.articles,'articles');return c;
}
export function themeCSS(themes){return themes.map(t=>':root[data-theme='+t.id+']{color-scheme:'+t.scheme+';'+colorKeys.map(k=>'--'+k+':'+t.tokens[k]).join(';')+';'+crtKeys.map(k=>'--crt-'+k+':'+t.crt[k]).join(';')+'}').join('\n')}
