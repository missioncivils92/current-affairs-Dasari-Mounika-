// storyboard: one still per slide (at 92% of each slide)
const { chromium } = require('playwright');(async()=>{const [,,spec,out,v]=process.argv;require('fs').copyFileSync(spec,'spec.js');
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']});
const p=await b.newPage({viewport:v?{width:1080,height:1920}:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+'/engine.html'+(v?'?v=1':''));await p.waitForFunction('window.ready');
const times=await p.evaluate(()=>window.SPEC.slides.map(s=>s.a+s.dur*.92));
for(let i=0;i<times.length;i++){await p.evaluate(t=>window.frame(t),times[i]);await p.screenshot({path:`${out}-${String(i+1).padStart(2,'0')}.png`});}
console.log(times.length,'slides');await b.close()})()
