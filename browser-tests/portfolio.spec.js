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
