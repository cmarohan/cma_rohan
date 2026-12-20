const { chromium } = require('playwright');
(async()=>{
  const times=process.argv.slice(2).map(Number);
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1920,height:1080}});
  p.on('pageerror',e=>console.log('PAGEERR',e.message)); p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
  await p.goto('file:///root/csl-video/part1/build/index.html'); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(400);
  for(const t of times){ await p.evaluate(t=>window.seek(t),t); await p.screenshot({path:`/root/csl-video/part1/stills/t${String(t).replace('.','_')}.png`}); }
  console.log('ok', await p.evaluate(()=>window.CUES.length+' cues'));
  await b.close();
})();
