const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file:///root/csl-video/part1/build/index.html');
console.log(JSON.stringify(await p.evaluate(()=>window.CUES)));await b.close();})();
