import {defineConfig} from '@playwright/test';
const use={browserName:'chromium'};
export default defineConfig({
 projects:[
  {name:'demo-regressions',testDir:'./browser-tests',use:{...use,baseURL:'http://127.0.0.1:4173'}},
  {name:'customized-portfolio',testDir:'./customization-tests',use:{...use,baseURL:'http://127.0.0.1:4174'}}
 ],
 webServer:[
  {command:'npm run preview -- --outDir dist-test --host 127.0.0.1 --port 4173 --strictPort',url:'http://127.0.0.1:4173',reuseExistingServer:false},
  {command:'npm run preview -- --outDir dist-custom --host 127.0.0.1 --port 4174 --strictPort',url:'http://127.0.0.1:4174',reuseExistingServer:false}
 ],
 reporter:'list',timeout:30000
});
