import {spawnSync} from 'node:child_process';
import {resolve} from 'node:path';
for(const [fixture,output] of [['demo-config.js','dist-test'],['custom-config.js','dist-custom']]){
 const result=spawnSync(process.execPath,['node_modules/vite/bin/vite.js','build','--outDir',output],{stdio:'inherit',env:{...process.env,RETROFOLIO_CONFIG_PATH:resolve('tests/fixtures',fixture)}});
 if(result.status!==0)process.exit(result.status||1);
}
