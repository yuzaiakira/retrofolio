import {defineConfig} from 'vite';
import defaultConfig from './retrofolio.config.js';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const configPath=process.env.RETROFOLIO_CONFIG_PATH?resolve(process.env.RETROFOLIO_CONFIG_PATH):null;
const config=configPath?(await import(pathToFileURL(configPath).href)).default:defaultConfig;
import {validateConfig,themeCSS} from './src/configSchema.js';
validateConfig(config);
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json=value=>JSON.stringify(value).replace(/</g,'\\u003c');
const {site,profile,themes}=config;
const title=profile.name+' — '+site.name;
const light=themes.find(t=>t.id==='light');
const tags=[
 ['name','theme-color',light.tokens.bg],['name','description',site.description],['name','author',profile.name],['name','robots','index, follow'],
 ['property','og:title',title],['property','og:description',site.socialDescription],['property','og:type','website'],['property','og:url',site.url],['property','og:site_name',site.name],
 ['name','twitter:card','summary'],['name','twitter:title',title],['name','twitter:description',site.socialDescription]
];
export default defineConfig({base:'./',resolve:configPath?{alias:[{find:'../retrofolio.config.js',replacement:configPath}]}:undefined,esbuild:{jsx:'automatic'},plugins:[{name:'retrofolio-configuration',transformIndexHtml:{order:'pre',handler(html){
 const init='(()=>{const ids='+json(themes.map(t=>t.id))+';let t='+json(site.defaultTheme)+';try{const saved=localStorage.getItem('+json(site.storageKey)+');if(ids.includes(saved))t=saved}catch{}if(t==="system")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})();';
 const head=tags.map(([attr,key,value])=>'<meta '+attr+'="'+esc(key)+'" content="'+esc(value)+'" />').join('\n')+'\n<link rel="canonical" href="'+esc(site.url)+'" />\n<link rel="icon" href="'+esc(site.favicon)+'" />\n<title>'+esc(title)+'</title>\n<style>'+themeCSS(themes)+'</style>\n<script>'+init+'</script>';
 return html.replace('lang="en"','lang="'+esc(site.language)+'"').replace('<!-- RETROFOLIO_HEAD -->',()=>head);
}}}]});
