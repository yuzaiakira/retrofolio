import {test,expect} from '@playwright/test';
const routes=[['/','THINK.'],['/works','Selected works'],['/works/kourosh-py','Kourosh.py'],['/journal','Field notes'],['/journal/static-sites','A small case for static websites'],['/lab','The lab'],['/about','Akira Yuzai'],['/contact','Say hello'],['/resume','Résumé'],['/missing','Page not found']];
for(const width of [320,390,768,1024,1440]){
  test('routes remain within viewport at '+width,async({page})=>{
    await page.setViewportSize({width,height:900});
    await page.emulateMedia({reducedMotion:'reduce'});
    for(const [route,title] of routes){
      await page.goto('/#'+route);
      await expect(page.locator('main h1').first()).toContainText(title);
      const sizes=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
      expect(sizes.scroll,'Horizontal overflow on '+route).toBeLessThanOrEqual(sizes.client+1);
    }
  });
}
test('mobile navigation, search, theme and direct links',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({colorScheme:'light'});
  await page.goto('/');
  await page.getByRole('button',{name:'Menu'}).click();
  await page.getByRole('navigation').getByRole('link',{name:'Works'}).click();
  await expect(page.getByRole('heading',{name:'Selected works.'})).toBeVisible();
  await page.getByRole('button',{name:'Tools',exact:true}).click();
  await expect(page.locator('.project-card')).toHaveCount(1);
  await page.getByRole('link',{name:'Kourosh.py',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Kourosh.py.'})).toBeVisible();
  await page.getByRole('button',{name:'Switch to dark theme'}).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.goto('/#/journal');
  await page.getByRole('button',{name:'Design',exact:true}).click();
  await expect(page.locator('.article-row')).toHaveCount(2);
});
test('lab and accessible article contents',async({page})=>{
  await page.goto('/#/lab');
  await page.getByRole('button',{name:'Paint row 1, column 1'}).click();
  await expect(page.getByRole('button',{name:'Paint row 1, column 1'})).toHaveCSS('background-color','rgb(164, 93, 67)');
  await page.getByRole('button',{name:'Clear',exact:true}).click();
  await page.getByRole('button',{name:'Midnight terminal',exact:true}).click();
  await expect(page.locator('.palette-swatches')).toContainText('#20231F');
  await page.goto('/#/journal/static-sites');
  await page.getByRole('button',{name:'Navigation matters'}).click();
  await expect(page.locator('.detail-section').filter({has:page.getByRole('heading',{name:'Navigation matters'})})).toBeFocused();
  await page.getByRole('link',{name:'Continue reading'}).click();
  await expect(page.getByRole('heading',{level:1})).not.toContainText('A small case for static websites');
});

test('animated headline and replayable workstation, with reduced-motion support',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/#/');
  const words=page.locator('.headline-word');
  await expect(words).toHaveCount(3);
  await expect(words.first()).toHaveCSS('animation-name','headline-reveal');
  await expect(words.nth(1)).toHaveCSS('animation-delay','0.225s');
  const scene=page.locator('.workstation-scene');
  const oldScene=await scene.elementHandle();
  await page.getByRole('button',{name:'Replay startup'}).click();
  await expect.poll(()=>oldScene.evaluate(el=>el.isConnected)).toBe(false);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(words.first()).toHaveCSS('animation-name','none');
  await expect(scene).toHaveCSS('animation-name','none');
});
test('motion navigation supports history and rapid hash changes',async({page})=>{
  await page.setViewportSize({width:1280,height:800});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/#/');
  await page.getByRole('navigation').getByRole('link',{name:'Works'}).click();
  await expect(page.locator('main')).toHaveAttribute('data-route','/works');
  await expect(page.locator('main')).toBeFocused();
  await page.getByRole('navigation').getByRole('link',{name:'Journal'}).click();
  await expect(page.locator('main')).toHaveAttribute('data-route','/journal');
  await page.goBack();
  await expect(page.locator('main')).toHaveAttribute('data-route','/works');
  await page.evaluate(()=>{location.hash='/lab';setTimeout(()=>{location.hash='/about'},20)});
  await expect(page.locator('main')).toHaveAttribute('data-route','/about');
  await expect(page.getByRole('heading',{name:'Akira Yuzai.'})).toBeVisible();
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.getByRole('navigation').getByRole('link',{name:'Contact'}).click();
  await expect(page.locator('main')).toHaveAttribute('data-route','/contact');
  await expect(page.locator('main')).toHaveCSS('animation-name','none');
});
for(const width of [390,1280]){
  test('visible exit and entrance animations at '+width,async({page})=>{
    await page.setViewportSize({width,height:844});
    await page.emulateMedia({reducedMotion:'no-preference'});
    // Verify the exact same behavior without a browser View Transition API.
    await page.addInitScript(()=>{Object.defineProperty(document,'startViewTransition',{value:undefined,configurable:true})});
    await page.goto('/#/works');
    await expect(page.locator('main')).toHaveAttribute('data-transition','idle');
    await page.evaluate(()=>{
      window.routeMotion=[];
      for(const type of ['animationstart','animationend'])document.addEventListener(type,e=>{
        if(e.target.matches('main')&&['route-exit','route-enter'].includes(e.animationName))window.routeMotion.push({type,name:e.animationName,route:e.target.dataset.route,time:performance.now(),duration:e.elapsedTime});
      });
    });
    if(width<900)await page.getByRole('button',{name:'Menu'}).click();
    await page.getByRole('navigation').getByRole('link',{name:'Journal'}).click();
    await expect(page.locator('main')).toHaveAttribute('data-transition','exiting');
    await expect(page.locator('main')).toHaveAttribute('data-route','/works');
    await expect(page.locator('main')).toHaveCSS('animation-duration','0.26s');
    await page.waitForFunction(()=>{const main=document.querySelector('main');const opacity=Number(getComputedStyle(main).opacity);return main.dataset.transition==='exiting'&&opacity<.85&&opacity>.08});
    await expect(page.locator('main')).toHaveAttribute('data-route','/journal');
    await expect(page.locator('main')).toHaveAttribute('data-transition','entering');
    await expect(page.locator('main')).toHaveCSS('animation-duration','0.54s');
    await page.waitForFunction(()=>{const main=document.querySelector('main');const opacity=Number(getComputedStyle(main).opacity);return main.dataset.transition==='entering'&&opacity<.9&&opacity>.08});
    await expect(page.locator('main')).toHaveAttribute('data-transition','idle');
    await expect(page.locator('main')).toHaveCSS('opacity','1');
    const events=await page.evaluate(()=>window.routeMotion);
    expect(events.map(e=>[e.type,e.name,e.route])).toEqual([['animationstart','route-exit','/works'],['animationend','route-exit','/works'],['animationstart','route-enter','/journal'],['animationend','route-enter','/journal']]);
    expect(events[1].duration).toBeCloseTo(.26,2);
    expect(events[3].duration).toBeCloseTo(.54,2);
    expect(events[3].time-events[0].time).toBeGreaterThan(650);
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.evaluate(()=>{location.hash='/about'});
    await expect(page.locator('main')).toHaveAttribute('data-route','/about');
    await expect(page.locator('main')).toHaveAttribute('data-transition','idle');
    await expect(page.locator('main')).toHaveCSS('animation-name','none');
  });
}

test('personal wordmark and linked footer credit',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/#/');
  await expect(page.locator('header .brand')).toHaveText('Akira Yuzai');
  await expect(page.locator('footer .brand')).toHaveText('Akira Yuzai');
  await expect(page.locator('footer .copyright')).toContainText('Made with ♥️ and a little ☕ by Akira.');
  await expect(page.locator('footer .copyright a')).toHaveAttribute('href','https://github.com/yuzaiakira');
  await expect(page.locator('footer .copyright a')).toHaveAttribute('target','_blank');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
});

test('command palette keyboard navigation and persisted five themes',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/#/');
 await page.getByRole('button',{name:'Search site'}).click();const dialog=page.getByRole('dialog',{name:'Search site'});await expect(dialog).toBeVisible();
 await dialog.getByRole('searchbox').fill('kourosh');await dialog.getByRole('searchbox').press('Enter');await expect(page.locator('main')).toHaveAttribute('data-route','/works/kourosh-py');
 await page.keyboard.press('Control+k');await expect(dialog).toBeVisible();await dialog.getByRole('searchbox').fill('amber');await dialog.getByRole('searchbox').press('Enter');await expect(page.locator('html')).toHaveAttribute('data-theme','amber');
 await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','amber');
 for(const theme of ['gameboy','macintosh','light','dark']){await page.getByLabel('Theme',{exact:true}).selectOption(theme);await expect(page.locator('html')).toHaveAttribute('data-theme',theme)}
 await page.getByRole('button',{name:'Search site'}).click();await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();
});
test('expanded lab supports painting history, Pong, terminal and sequencer',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/#/lab');const cell=page.getByRole('button',{name:'Paint row 1, column 1',exact:true});
 await cell.click();
 await expect(cell).toHaveCSS('background-color','rgb(164, 93, 67)');
 const second=page.getByRole('button',{name:'Paint row 1, column 2',exact:true});
 await second.click();
 await expect(second).toHaveCSS('background-color','rgb(164, 93, 67)');
 const undo=page.getByRole('button',{name:'Undo',exact:true}),redo=page.getByRole('button',{name:'Redo',exact:true});
 await undo.click();
 await expect(second).not.toHaveCSS('background-color','rgb(164, 93, 67)');
 await expect(cell).toHaveCSS('background-color','rgb(164, 93, 67)');
 await undo.click();
 await expect(cell).not.toHaveCSS('background-color','rgb(164, 93, 67)');
 await redo.click();
 await expect(cell).toHaveCSS('background-color','rgb(164, 93, 67)');
 await expect(second).not.toHaveCSS('background-color','rgb(164, 93, 67)');
 await redo.click();
 await expect(second).toHaveCSS('background-color','rgb(164, 93, 67)');
 await expect(redo).toBeDisabled();
 await page.getByRole('button',{name:'Play Pong'}).click();await expect(page.getByRole('button',{name:'Pause',exact:true})).toBeVisible();await page.getByRole('button',{name:'Pause',exact:true}).click();
 await page.getByRole('textbox',{name:'Terminal command'}).fill('whoami');await page.getByRole('button',{name:'Run',exact:true}).click();await expect(page.getByRole('log')).toContainText('Akira Yuzai');
 await page.getByRole('combobox',{name:'Note 1',exact:true}).selectOption('5');await expect(page.getByRole('combobox',{name:'Note 1',exact:true})).toHaveValue('5');
 await page.getByRole('button',{name:'Play chiptune'}).click();await expect(page.getByRole('button',{name:'Stop chiptune'})).toBeVisible();await page.getByRole('button',{name:'Stop chiptune'}).click();
});
test('contribution calendar uses real daily counts, ranges and aligned weeks',async({page})=>{
 await page.setViewportSize({width:320,height:800});
 await page.emulateMedia({reducedMotion:'reduce'});
 const days=Array.from({length:365},(_,i)=>({date:new Date(Date.UTC(2025,0,1+i)).toISOString().slice(0,10),count:i===364?12:i===363?3:0,level:i===364?4:i===363?2:0}));
 await page.route('**/github-activity.json',r=>r.fulfill({json:{status:'ok',username:'yuzaiakira',generatedAt:'2025-12-31T12:00:00Z',publicRepos:3,stars:2,followers:1,languages:[{name:'Rust',count:1}],calendar:{source:'github-public-profile',days,total:15,from:days[0].date,to:days.at(-1).date},commits:[],partial:false}}));
 await page.goto('/#/');
 const panel=page.locator('.contribution-panel');
 await expect(panel.getByRole('heading',{name:'GitHub contributions'})).toBeVisible();
 await expect(panel.locator('.calendar-total')).toContainText('15 contributions');
 await expect(panel.locator('button.contribution-cell')).toHaveCount(365);
 await expect(panel.locator('.calendar-detail')).toContainText('12 contributions');
 await panel.getByRole('button',{name:'28 days',exact:true}).click();
 await expect(panel.locator('button.contribution-cell')).toHaveCount(28);
 await panel.locator('[data-date="2025-12-30"]').click();
 await expect(panel.locator('.calendar-detail')).toContainText('3 contributions');
 await panel.getByRole('button',{name:'90 days',exact:true}).click();
 await expect(panel.locator('button.contribution-cell')).toHaveCount(90);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
 await expect(page.locator('.activity-panel')).toContainText('Rust');
 await page.unroute('**/github-activity.json');
 await page.route('**/github-activity.json',r=>r.fulfill({json:{status:'ok',username:'yuzaiakira',generatedAt:'2025-12-31T12:00:00Z',publicRepos:3,stars:2,followers:1,languages:[],calendar:null,commits:[],partial:true}}));
 await page.reload();await expect(panel).toContainText('calendar is unavailable');
 await expect(panel.locator('button.contribution-cell')).toHaveCount(0);
 await page.unroute('**/github-activity.json');await page.route('**/github-activity.json',r=>r.fulfill({json:{status:'unavailable'}}));
 await page.reload();await expect(page.locator('.activity-panel')).toContainText('snapshot is unavailable');
});

test('home CRT behaves like a continuous keyboard shell',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/#/');
 const crt=page.locator('.crt-case'),screen=crt.locator('.shell-scroll'),input=crt.getByRole('textbox',{name:'Workstation command'}),log=crt.getByRole('log');
 await expect(crt).toBeVisible();await expect(log).toContainText('Portfolio shell loaded');
 await expect(crt.locator('.crt-screen button')).toHaveCount(0);
 await expect(crt.locator('.shell-prompt')).toContainText('akira@retrofolio:~$');
 await log.getByText('Portfolio shell loaded',{exact:false}).click();await expect(input).toBeFocused();
 await input.fill('who');await input.press('Tab');await expect(input).toHaveValue('whoami');
 await input.press('Enter');await expect(log).toContainText('Akira Yuzai');await expect(input).toBeFocused();
 await input.press('ArrowUp');await expect(input).toHaveValue('whoami');await input.press('ArrowDown');await expect(input).toHaveValue('');
 await input.fill('projects');await input.press('Enter');await expect(log).toContainText('Kourosh.py');
 await input.fill('history');await input.press('Enter');await expect(log).toContainText('2  projects');
 await input.fill('unfinished');await input.press('Control+c');await expect(log).toContainText('unfinished^C');await expect(input).toHaveValue('');
 await input.press('Control+l');await expect(log).toHaveText('');
 await input.fill('help');await input.press('Enter');await expect(log).toContainText('Commands:');
 await input.press('Shift+Tab');await expect(input).not.toBeFocused();
 await crt.getByRole('button',{name:'Replay startup'}).click();await expect(log).toContainText('Portfolio shell loaded');
 await input.fill('open wo');await input.press('Tab');await expect(input).toHaveValue('open works');
 await input.press('Enter');await expect(page.locator('main')).toHaveAttribute('data-route','/works');
});
test('CRT touch viewport supports a native keyboard input and in-screen scrollback',async({browser})=>{
 const context=await browser.newContext({viewport:{width:320,height:740},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const page=await context.newPage();
 try{await page.goto('/#/');const screen=page.locator('.shell-scroll'),input=page.getByRole('textbox',{name:'Workstation command'});
 await input.tap();await expect(input).toBeFocused();await expect(input).toHaveAttribute('enterkeyhint','go');
 for(let i=0;i<5;i++){await input.fill('help');await input.press('Enter')}
 await expect.poll(()=>screen.evaluate(el=>Math.abs(el.scrollHeight-el.clientHeight-el.scrollTop))).toBeLessThanOrEqual(2);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
 }finally{await context.close()}
});
for(const width of [390,1280]){
 test('footer actions align at '+width,async({page})=>{
   await page.setViewportSize({width,height:844});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/#/about');
   const links=page.locator('footer .footer-links');
   const boxes=await links.locator('a,button').evaluateAll(nodes=>nodes.map(el=>{const r=el.getBoundingClientRect();return {top:r.top,height:r.height,bottom:r.bottom}}));
   expect(boxes).toHaveLength(4);expect(Math.max(...boxes.map(b=>b.top))-Math.min(...boxes.map(b=>b.top))).toBeLessThanOrEqual(1);
   expect(Math.max(...boxes.map(b=>b.bottom))-Math.min(...boxes.map(b=>b.bottom))).toBeLessThanOrEqual(1);
   await links.getByRole('button',{name:'Back to top'}).click();await expect.poll(()=>page.evaluate(()=>scrollY)).toBe(0);
 });
}
