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
test('navigation fallback without View Transition API',async({page})=>{
  await page.addInitScript(()=>{Object.defineProperty(document,'startViewTransition',{value:undefined,configurable:true})});
  await page.goto('/#/');
  await page.getByRole('link',{name:'Explore my work'}).click();
  await expect(page.locator('main')).toHaveAttribute('data-route','/works');
  await expect(page.locator('main')).toHaveCSS('animation-name','route-fallback-in');
});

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
