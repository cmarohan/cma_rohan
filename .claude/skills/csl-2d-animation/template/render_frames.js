const { chromium } = require('playwright');
const fs=require('fs');
const [w,W,total]=[+process.argv[2],+process.argv[3],+process.argv[4]];
(async()=>{
  fs.mkdirSync('frames',{recursive:true});
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1920,height:1080}});
  await p.goto('file:///root/csl-video/part1/build/index.html'); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(400);
  for(let i=w;i<total;i+=W){
    await p.evaluate(t=>window.seek(t),i/30);
    await p.screenshot({path:`frames/f${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:93});
  }
  await b.close();
})();
